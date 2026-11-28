// The web simulator's page: loads one plug-in's build (s9000.js or d9000.js), draws its
// screen, works its controls, plays its sound and feeds it MIDI.
'use strict';

const PLUGINS = { s9000: { name: 'S-9000', channel: 1 }, d9000: { name: 'D-9000', channel: 10 } };
const which = PLUGINS[ new URLSearchParams( location.search ).get( 'p' ) ] ? new URLSearchParams( location.search ).get( 'p' ) : 's9000';
const plugin = PLUGINS[ which ];
const STORE = 'nt-sim-' + which;

// the NT's control bits (distingnt/api.h)
const B = { button1: 1 << 0, button2: 1 << 1, button3: 1 << 2, button4: 1 << 3, potButton: [ 1 << 4, 1 << 5, 1 << 6 ], encButton: [ 1 << 7, 1 << 8 ] };

let M = null;				// the module
let held = 0;				// buttons held
let keyShift = false;
let paramView = false, paramIndex = 0;
let channel = plugin.channel, octave = 0, velocity = 100;
let audio = null;

document.title = plugin.name + ' simulator';
document.getElementById( 'title' ).textContent = plugin.name + ' in the browser';
document.getElementById( 'tab-' + which ).classList.add( 'on' );

// ---------------------------------------------------------------------------
// Start: load the build; the sound needs a click (browsers start audio only on one)

const script = document.createElement( 'script' );
script.src = which + '.js';
script.onload = async () => {
	M = await createSim( { locateFile: ( f ) => f } );
	if ( !M._sim_init() ) { document.getElementById( 'loadingNote' ).textContent = 'The plug-in did not start.'; return; }
	restore();
	document.getElementById( 'loadingNote' ).textContent = 'Sound starts when you power on.';
	requestAnimationFrame( frame );
	showCard();
};
script.onerror = () => { document.getElementById( 'loadingNote' ).textContent = 'Could not load ' + which + '.js'; };
document.head.appendChild( script );

document.getElementById( 'powerBtn' ).onclick = () => {
	if ( !M ) return;
	startAudio();
	startMidi();
	document.getElementById( 'power' ).remove();
};

function startAudio()
{
	const Ctx = window.AudioContext || window.webkitAudioContext;
	audio = new Ctx( { sampleRate: 48000 } );
	const node = audio.createScriptProcessor( 1024, 0, 2 );
	node.onaudioprocess = ( e ) => {
		const n = e.outputBuffer.length;
		const l = M._sim_render( n ) >> 2, r = M._sim_right() >> 2;
		e.outputBuffer.getChannelData( 0 ).set( M.HEAPF32.subarray( l, l + n ) );
		e.outputBuffer.getChannelData( 1 ).set( M.HEAPF32.subarray( r, r + n ) );
	};
	node.connect( audio.destination );
	audio.resume();
}

// ---------------------------------------------------------------------------
// The preset, kept in this browser

function save() { if ( M ) try { localStorage.setItem( STORE, M.UTF8ToString( M._sim_save() ) ); } catch ( e ) {} }
function restore()
{
	let text = null;
	try { text = localStorage.getItem( STORE ); } catch ( e ) {}
	if ( !text ) return;
	const p = M.stringToNewUTF8( text );
	M._sim_load( p );
	M._free( p );
}
setInterval( save, 3000 );
addEventListener( 'pagehide', save );

document.getElementById( 'reset' ).onclick = () => {
	try { localStorage.removeItem( STORE ); } catch ( e ) {}
	location.reload();
};

// ---------------------------------------------------------------------------
// The screen

const canvas = document.getElementById( 'screen' );
const ctx = canvas.getContext( '2d' );
const image = ctx.createImageData( 1024, 256 );
const knobs = [ ...document.querySelectorAll( '.knob[data-pot]' ) ];
const meters = document.getElementById( 'meters' );
for ( let o = 0; o < 8; ++o )
{
	const m = document.createElement( 'div' );
	m.className = 'meter';
	m.innerHTML = '<i></i><b>' + ( o + 1 ) + '</b>';
	meters.appendChild( m );
}

function frame()
{
	M._sim_setup_ui();
	const px = M._sim_screen( paramView ? paramIndex : -1 );
	const src = M.HEAPU8.subarray( px, px + 256 * 64 );
	const d = image.data;
	for ( let y = 0; y < 256; ++y )
		for ( let x = 0; x < 1024; ++x )
		{
			const i = ( y * 1024 + x ) * 4;
			const gap = ( x & 3 ) === 3 || ( y & 3 ) === 3;
			const l = gap ? 0 : src[ ( y >> 2 ) * 256 + ( x >> 2 ) ] / 15;
			d[i] = 225 * l + ( l ? 10 : 0 ); d[i + 1] = 240 * l + ( l ? 10 : 0 ); d[i + 2] = 255 * l; d[i + 3] = 255;
		}
	ctx.putImageData( image, 0, 0 );
	for ( let i = 0; i < 3; ++i )
		knobs[i].querySelector( '.mark' ).style.transform = 'rotate(' + ( 180 + ( -135 + 270 * M._sim_pot( i ) ) ) + 'deg)';
	const mon = +document.getElementById( 'monitor' ).value;
	[ ...meters.children ].forEach( ( m, o ) => {
		m.querySelector( 'i' ).style.height = Math.min( 100, M._sim_meter( o ) * 10 ) + '%';
		m.classList.toggle( 'muted', mon !== 0 && ( o >> 1 ) !== mon - 1 );
	} );
	document.getElementById( 'keyStatus' ).textContent = 'Keyboard: from ' + noteName( 60 + 12 * octave ) + ', velocity ' + velocity + '.';
	requestAnimationFrame( frame );
}

function noteName( n ) { return [ 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B' ][ n % 12 ] + ( Math.floor( n / 12 ) - 1 ); }

// ---------------------------------------------------------------------------
// Controls

function buttons() { return held | ( keyShift ? B.button4 : 0 ); }
function ui( encL = 0, encR = 0, pot = -1, value = 0 )
{
	if ( !M ) return;
	if ( paramView )
	{
		const mul = keyShift ? 10 : 1;
		if ( encL ) paramIndex = Math.max( 0, Math.min( M._sim_param_count() - 1, paramIndex + encL * mul ) );
		if ( encR ) M._sim_param_step( paramIndex, encR * mul );
		return;
	}
	M._sim_ui( buttons(), encL, encR, pot, value );
}
function press( bit, down )
{
	if ( down ) held |= bit; else held &= ~bit;
	if ( bit === B.button2 && down ) paramView = !paramView;
	if ( bit === B.button2 ) { document.querySelector( '[data-btn="2"]' ).classList.toggle( 'on', paramView ); return; }
	ui();
}

// pots: drag up and down, scroll; a double-click pushes
knobs.forEach( ( k, i ) => {
	let startY = 0, startV = 0, dragging = false;
	k.addEventListener( 'pointerdown', ( e ) => { dragging = true; startY = e.clientY; startV = M ? M._sim_pot( i ) : 0; k.setPointerCapture( e.pointerId ); } );
	k.addEventListener( 'pointermove', ( e ) => { if ( dragging ) ui( 0, 0, i, Math.max( 0, Math.min( 1, startV + ( startY - e.clientY ) / 200 ) ) ); } );
	k.addEventListener( 'pointerup', () => { dragging = false; } );
	k.addEventListener( 'wheel', ( e ) => { e.preventDefault(); ui( 0, 0, i, Math.max( 0, Math.min( 1, M._sim_pot( i ) - Math.sign( e.deltaY ) * 0.005 ) ) ); }, { passive: false } );
	k.addEventListener( 'dblclick', () => { k.classList.add( 'pushed' ); press( B.potButton[i], true ); setTimeout( () => { press( B.potButton[i], false ); k.classList.remove( 'pushed' ); }, 120 ); } );
} );

// encoders: drag sideways, scroll; a click pushes
document.querySelectorAll( '.knob[data-enc]' ).forEach( ( k ) => {
	const i = +k.dataset.enc;
	let startX = 0, moved = false, down = false, acc = 0;
	const turn = ( d ) => ui( i ? 0 : d, i ? d : 0 );
	k.addEventListener( 'pointerdown', ( e ) => { down = true; moved = false; startX = e.clientX; acc = 0; k.setPointerCapture( e.pointerId ); } );
	k.addEventListener( 'pointermove', ( e ) => {
		if ( !down ) return;
		const steps = Math.trunc( ( e.clientX - startX ) / 14 );
		if ( steps !== acc ) { turn( Math.sign( steps - acc ) ); acc += Math.sign( steps - acc ); moved = true; }
	} );
	k.addEventListener( 'pointerup', () => {
		if ( down && !moved ) { k.classList.add( 'pushed' ); press( B.encButton[i], true ); setTimeout( () => { press( B.encButton[i], false ); k.classList.remove( 'pushed' ); }, 100 ); }
		down = false;
	} );
	k.addEventListener( 'wheel', ( e ) => { e.preventDefault(); turn( e.deltaY < 0 ? 1 : -1 ); }, { passive: false } );
} );

document.querySelectorAll( '.btn' ).forEach( ( b ) => {
	const n = +b.dataset.btn;
	const bit = B[ 'button' + n ];
	b.addEventListener( 'pointerdown', ( e ) => { b.setPointerCapture( e.pointerId ); if ( n === 4 ) { keyShift = true; ui(); } else press( bit, true ); if ( n !== 2 ) b.classList.add( 'on' ); } );
	b.addEventListener( 'pointerup', () => { if ( n === 4 ) { keyShift = false; ui(); } else press( bit, false ); if ( n !== 2 ) b.classList.remove( 'on' ); } );
} );

// the keyboard: by key position, so any layout works
const NOTE_KEYS = [ 'KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon', 'Quote' ];
const sounding = new Map();
function key( e, down )
{
	if ( !M || e.target.tagName === 'SELECT' || e.metaKey || e.ctrlKey ) return;
	const c = e.code;
	const ni = NOTE_KEYS.indexOf( c );
	if ( ni >= 0 )
	{
		e.preventDefault();
		if ( e.repeat ) return;
		const st = 0x90 | ( ( channel - 1 ) & 15 );
		if ( down ) { const n = 60 + 12 * octave + ni; if ( n < 128 ) { sounding.set( c, n ); M._sim_midi( st, n, velocity ); } }
		else if ( sounding.has( c ) ) { M._sim_midi( 0x80 | ( ( channel - 1 ) & 15 ), sounding.get( c ), 0 ); sounding.delete( c ); }
		return;
	}
	if ( /^Digit[1-8]$/.test( c ) ) { if ( !e.repeat ) M._sim_gate( +c[5] - 1, down ? 5 : 0 ); return; }
	const handled = () => e.preventDefault();
	switch ( c )
	{
	case 'ShiftLeft': case 'ShiftRight': keyShift = down; document.querySelector( '[data-btn="4"]' ).classList.toggle( 'on', down ); ui(); return;
	case 'ArrowLeft': handled(); if ( down ) ui( -1 ); return;
	case 'ArrowRight': handled(); if ( down ) ui( 1 ); return;
	case 'ArrowUp': handled(); if ( down ) ui( 0, 1 ); return;
	case 'ArrowDown': handled(); if ( down ) ui( 0, -1 ); return;
	}
	if ( e.repeat ) return;
	switch ( c )
	{
	case 'Enter': handled(); press( B.encButton[0], down ); break;
	case 'Tab': handled(); press( B.encButton[1], down ); break;
	case 'Space': handled(); press( B.button3, down ); break;
	case 'KeyZ': if ( down ) octave = Math.max( -4, octave - 1 ); break;
	case 'KeyX': if ( down ) octave = Math.min( 4, octave + 1 ); break;
	case 'KeyC': if ( down ) velocity = Math.max( 1, velocity - 10 ); break;
	case 'KeyV': if ( down ) velocity = Math.min( 127, velocity + 10 ); break;
	}
}
addEventListener( 'keydown', ( e ) => key( e, true ) );
addEventListener( 'keyup', ( e ) => key( e, false ) );

// ---------------------------------------------------------------------------
// The side: what you hear, the channel, the clock, MIDI in, your sounds

const chanSel = document.getElementById( 'channel' );
for ( let c = 1; c <= 16; ++c ) chanSel.add( new Option( c, c, false, c === channel ) );
chanSel.onchange = () => { channel = +chanSel.value; };
document.getElementById( 'monitor' ).onchange = ( e ) => M && M._sim_monitor( +e.target.value );
const bpmSel = document.getElementById( 'bpm' );
for ( let b = 60; b <= 200; b += 5 ) bpmSel.add( new Option( b + ' BPM', b, false, b === 120 ) );
const clockChanged = () => M && M._sim_clock( document.getElementById( 'clock' ).checked ? 1 : 0, +bpmSel.value );
document.getElementById( 'clock' ).onchange = clockChanged;
bpmSel.onchange = clockChanged;

function startMidi()
{
	const status = document.getElementById( 'midiStatus' );
	if ( !navigator.requestMIDIAccess ) { status.textContent = 'MIDI: this browser has no Web MIDI (Chrome and Edge do).'; return; }
	navigator.requestMIDIAccess().then( ( access ) => {
		const connect = () => {
			const names = [];
			access.inputs.forEach( ( input ) => { input.onmidimessage = midiIn; names.push( input.name ); } );
			status.textContent = names.length ? 'MIDI in: ' + names.join( ', ' ) + '.' : 'MIDI: no inputs found. Plug one in, it joins by itself.';
		};
		access.onstatechange = connect;
		connect();
	}, () => { status.textContent = 'MIDI: not allowed by the browser.'; } );
}

function midiIn( e )
{
	const d = e.data;
	let i = 0;
	while ( i < d.length )
	{
		const s = d[i];
		if ( s >= 0xf8 ) { M._sim_realtime( s ); ++i; continue; }
		if ( s >= 0xf0 ) return;		// SysEx and the like
		const len = ( s & 0xf0 ) === 0xc0 || ( s & 0xf0 ) === 0xd0 ? 2 : 3;
		M._sim_midi( s, d[i + 1] || 0, len === 3 ? d[i + 2] || 0 : 0 );
		i += len;
	}
}

// a folder of WAVs joins the card; the plug-in starts again on the new card, settings kept
document.getElementById( 'folder' ).onchange = async ( e ) => {
	const files = [ ...e.target.files ];
	let wavs = 0, lib = false;
	for ( const f of files )
	{
		const parts = ( f.webkitRelativePath || f.name ).split( '/' );
		const folder = parts.length > 1 ? parts[ parts.length - 2 ] : 'Loaded';
		const data = new Uint8Array( await f.arrayBuffer() );
		if ( /^drums\.lib$/i.test( f.name ) )
		{
			M.FS.mkdirTree( '/card/samples/DrumkitLib' );
			M.FS.writeFile( '/card/samples/DrumkitLib/DRUMS.LIB', data );
			lib = true;
		}
		else if ( /\.wav$/i.test( f.name ) && !f.name.startsWith( '._' ) )
		{
			M.FS.mkdirTree( '/card/samples/' + folder );
			M.FS.writeFile( '/card/samples/' + folder + '/' + f.name, data );
			++wavs;
		}
	}
	save();
	M._sim_init();
	restore();
	showCard( wavs + ' sounds' + ( lib ? ' and a pattern library' : '' ) + ' loaded.' );
	e.target.value = '';
};

function showCard( extra )
{
	const folders = M.FS.readdir( '/card/samples' ).filter( ( n ) => n[0] !== '.' && n !== 'DrumkitLib' );
	document.getElementById( 'cardStatus' ).textContent = 'On the card: ' + folders.join( ', ' ) + '.' + ( extra ? ' ' + extra : '' );
}
