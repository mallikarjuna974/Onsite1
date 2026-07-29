import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
let speed=1;
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight ,false);
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

// const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// const cube = new THREE.Mesh( geometry, material );
// scene.add( cube );



const geometry = new THREE.SphereGeometry( 5, 32, 16 );
const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
const sphere = new THREE.Mesh( geometry, material );
sphere.translateX(23);
scene.add( sphere);
sphere.dragToLook=true;
// const controls=new FlyControls(sphere,null);


// const controls = new THREE.FlyControls(sphere, null);
// controls.dragToLook = true;

//generate objects randomly
// const generator = new SkyscraperGenerator( { seed: 35, totalHeight: 140 }, material );
// scene.add( generator.build() ); // a single Mesh

 
const g = new THREE.SphereGeometry( 5, 32, 16 );
const m = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
const police = new THREE.Mesh( g, m );
scene.add( police);
police.translateX(23);
police.translateY(-20);

// const g1 = new THREE.BoxGeometry( 5, 32, 16 );
// const m1 = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
// const police1 = new THREE.Mesh( g1, m1 );
// scene.add( police1);
let blocks=[];
class Obstacle{
    constructor(x,y,l,b){
        this.x=x;
        this.y=y;
        this.l=l;
        this.b=b;
    }
}

function generateObstacles(){
    if(blocks.length>6) return;
    let width=window.innerWidth/2;
    let x=Math.floor(Math.random()*width)-width/2;
    let y=0;
    let obj=new Obstacle(x,y,10,10);
    console.log(1);
    let a1 = new THREE.BoxGeometry( x,y,15 );
    let b1= new THREE.MeshBasicMaterial( { color: 0xffff00 } );
    let p1 = new THREE.Mesh( a1, b1 );
    p1.translateX(x);
    p1.translateY(y);
    scene.add( p1);
}
function update(){
    blocks.forEach((block)=>{
        block.translateY(block.y+2);
        block.y += 2; 
        if(block.position.y <=  -1) {
            block.geometry.dispose();
            block.material.dispose();
            scene.remove(block);
        }
    });

    renderer.render(scene, camera);
}

// const materials = new THREE.LineBasicMaterial( { color: 0x0000ff } );
// const points = [];
// points.push( new THREE.Vector3( - 50, -50, 0 ) );
// points.push( new THREE.Vector3( -20, 70, 0 ) );
// // points.push( new THREE.Vector3( 50, 50, 0 ) );

// const geometrys = new THREE.BufferGeometry().setFromPoints( points );
// const line = new THREE.Line( geometrys, materials );
// scene.add( line );
camera.position.set( -52, -71, 100 );
camera.lookAt( 0, 0, 0 );
// camera.position.z = 100;

function movesphere(speed){
    sphere.translateY(speed);
}

function movepolice(speed){
    police.translateY(-speed);
}
 let gameid=setInterval(()=>{
            generateObstacles();
    },5000)
function animate( time ) {
    //generateObstacles()
    update();
    movesphere(speed);
//   sphere.rotation.x = time / 2000;
//   sphere.rotation.y = time / 1000;
    movepolice(-speed);
   
  renderer.render( scene, camera );

}