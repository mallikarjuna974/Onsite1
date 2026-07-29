import * as THREE from 'three';
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight,true);
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );
let speed=1;
let pos=3;
let running=true;
const geometry = new THREE.SphereGeometry( 5, 32, 16 );
const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
const sphere = new THREE.Mesh( geometry, material );
sphere.translateX(23);
scene.add( sphere);
sphere.dragToLook=true;
const g = new THREE.SphereGeometry( 5, 32, 16 );
const m = new THREE.MeshBasicMaterial( { color: 0x0ff000 } );
const police = new THREE.Mesh( g, m );
scene.add( police);
police.translateX(23);
police.translateY(-20);
let blocks=[];
class Obstacle{
    constructor(x,y,l,b){
        this.x=x;
        this.y=y;
        this.l=l;
        this.b=b;
    }
}
window.addEventListener('keydown',(event)=>{
    if(event.key=="ArrowLeft"){
        moveLeft();
    }
    if(event.key=="ArrowRight"){
        moveRight();
    }
    if(event.key=="ArrowUp"){
        moveUp();
    }
    if(event.key=="ArrowDown"){
        moveDown();
    }
});
const lines=[-30,-15,0,15,30];
const values=[-1.5*15,-0.5*15,0.5*15,1.5*15];
for(let i=0;i<lines.length;i++){
    const materials = new THREE.LineBasicMaterial( { color: 0x0000ff } );
    const points = [];
    points.push( new THREE.Vector3( lines[i], -80, 0 ) );
    points.push( new THREE.Vector3( lines[i], 800, 0 ) );
// // points.push( new THREE.Vector3( 50, 50, 0 ) );
    const geometrys = new THREE.BufferGeometry().setFromPoints( points );
    const line = new THREE.Line( geometrys, materials );
    scene.add( line );
}
function moveRight(){
    if(!running) return;
    if(pos==3) return;
    sphere.translateX(15);
    setTimeout(()=>{police.translateX(15);},600);
    pos++;
}
function moveLeft(){
    if(!running) return;
    if(pos==0) return;
    sphere.translateX(-15);
    setTimeout(()=>{police.translateX(-15);},600);
    pos--;
}
let h=0;
function moveUp(){
    if(!running || h ) return;
    sphere.translateZ(10);
    h=1;
    setTimeout(()=>{ if(!h){return;}sphere.translateZ(-10); h=0;},2000);
}
function moveDown(){
    if(!running || !h ) return;
    sphere.translateZ(-10);
    h=0;
}
function generateObstacles(){
    if(blocks.length>6) return;
    let index=Math.floor(Math.random()*4);
    let x=values[index];
    let y=180;
    let obj=new Obstacle(x,y,10,10);
    console.log(1);
    let a1 = new THREE.BoxGeometry( obj.l,obj.b,15 );
    let b1= new THREE.MeshBasicMaterial( { color: 0xf00000 } );
    let p1 = new THREE.Mesh( a1, b1 );
    p1.translateX(x);
    p1.translateY(y);
    scene.add( p1);
    blocks.push(p1);
}
function update(){
    if(!running) return;
    for(let i = blocks.length - 1; i >= 0; i--){
        let block = blocks[i];
        block.translateY(-0.5);    
        if(Math.abs(block.position.x - sphere.position.x)<5 && Math.abs(block.position.y - sphere.position.y) < 8 && h==0){
            running=false;
            clearInterval(gameid);
        }        
        if(block.position.y <= -80){
            block.geometry.dispose();
            block.material.dispose();
            scene.remove(block);
            blocks.splice(i,1);
        }
    }
    renderer.render(scene, camera);
}

camera.position.set( 0, -40, 40 );
camera.lookAt( 0, 0, 0 );
function movesphere(speed){
    sphere.translateY(speed);
}
function movepolice(speed){
    police.translateY(-speed);
}
let gameid=setInterval(()=>{
            generateObstacles();
    },5000);
function animate( time ) {
    //generateObstacles()
    update();
    //movesphere(speed);
//   sphere.rotation.x = time / 2000;
//   sphere.rotation.y = time / 1000;
    //
  renderer.render( scene, camera );
}
// const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// const cube = new THREE.Mesh( geometry, material );
// scene.add( cube );

// const materials = new THREE.LineBasicMaterial( { color: 0x0000ff } );
// const points = [];
// points.push( new THREE.Vector3( - 50, -50, 0 ) );
// points.push( new THREE.Vector3( -20, 70, 0 ) );
// // points.push( new THREE.Vector3( 50, 50, 0 ) );

// const geometrys = new THREE.BufferGeometry().setFromPoints( points );
// const line = new THREE.Line( geometrys, materials );
// scene.add( line );


// const g1 = new THREE.BoxGeometry( 5, 32, 16 );
// const m1 = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
// const police1 = new THREE.Mesh( g1, m1 );
// scene.add( police1);
