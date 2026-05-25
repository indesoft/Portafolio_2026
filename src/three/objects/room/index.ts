import { resources } from "../../../utils/resources";
import { scene } from "../../core/scene";
import { Euler, Group, Mesh, MeshBasicMaterial, TextureLoader, PlaneGeometry, DoubleSide, LinearSRGBColorSpace } from "three";
import { getRoomMaterial } from "../../common/materials";
import { sceneWeights } from "../../../animations/scenes";
import gsap from "gsap";
import { shadow } from "./shadow";
import { desktops } from "./desktops";
import { mouse } from "./mouse";
import { messagePopup } from "./message-popup";
import { penguin } from "./penguin";
import { music } from "./music";

import type { Object3D } from "three";

const group = new Group();
const chairScrollRotation = new Euler();

let objects: {
  blackboard: Mesh;
  carpet: Mesh;
  chair: Mesh;
  frame: Mesh;
  mouse: Mesh;
  music: Mesh;
  penguin: Mesh;
  "penguin-wing-left": Mesh;
  "penguin-wing-right": Mesh;
  plant: Mesh;
  room: Mesh;
  shelf: Mesh;
} | null = null;

const init = () => {
  gsap.ticker.add(tick);
  initObjects();
  shadow.init();
  desktops.init();
  messagePopup.init();
  if (objects?.mouse) mouse.init(objects.mouse);
  if (objects?.penguin)
    penguin.init(objects.penguin, { left: objects["penguin-wing-left"], right: objects["penguin-wing-right"] });

  if (objects?.music) music.init(objects.music);
};

const initObjects = () => {
  if (objects) return;
  const resource = resources.items["room-model"];

  const penguin = resource.scene.children.find((child: Object3D) => child.name === "penguin");
  objects = {
    blackboard: resource.scene.children.find((child: Object3D) => child.name === "blackboard"),
    carpet: resource.scene.children.find((child: Object3D) => child.name === "carpet"),
    chair: resource.scene.children.find((child: Object3D) => child.name === "chair"),
    frame: resource.scene.children.find((child: Object3D) => child.name === "frame"),
    mouse: resource.scene.children.find((child: Object3D) => child.name === "mouse"),
    music: resource.scene.children.find((child: Object3D) => child.name === "music"),
    plant: resource.scene.children.find((child: Object3D) => child.name === "plant"),
    room: resource.scene.children.find((child: Object3D) => child.name === "room"),
    shelf: resource.scene.children.find((child: Object3D) => child.name === "shelf"),
    penguin,
    "penguin-wing-left": penguin.children.find((child: Object3D) => child.name === "penguin-wing-left"),
    "penguin-wing-right": penguin.children.find((child: Object3D) => child.name === "penguin-wing-right"),
  };

  Object.values(objects).forEach((object) => {
    if (!object) return;
    const mat = getRoomMaterial();
    object.material = mat;

    if (object.name === "frame") {
      // Create a frame container group to replace the original empty frame
      const frameGroup = new Group();
      frameGroup.position.copy(object.position);
      frameGroup.rotation.copy(object.rotation);
      frameGroup.scale.copy(object.scale);

      // Create a backing/border (clear frame, e.g., light metallic/wood)
      const borderGeometry = new PlaneGeometry(1.05, 1.05);
      const borderMaterial = new MeshBasicMaterial({ color: 0xdddddd }); // Light metallic frame
      const borderMesh = new Mesh(borderGeometry, borderMaterial);
      frameGroup.add(borderMesh);

      // Create the photo mesh inside the border
      const photoGeometry = new PlaneGeometry(0.9, 0.9);
      const loader = new TextureLoader();
      const bobMarleyTex = loader.load("/bob-marley.jpg");
      bobMarleyTex.flipY = false;
      const photoMaterial = new MeshBasicMaterial({ map: bobMarleyTex });
      const photoMesh = new Mesh(photoGeometry, photoMaterial);
      photoMesh.position.z = 0.005; // Place it slightly in front of the border
      frameGroup.add(photoMesh);

      group.add(frameGroup);
      object.visible = false; // Hide the original blue frame mesh
    }

    if (object.name === "chair") {
      const loader = new TextureLoader();
      const logoTex = loader.load("/betpredator.jpeg");
      logoTex.colorSpace = LinearSRGBColorSpace;
      const logoGeom = new PlaneGeometry(0.35, 0.35);
      const logoMat = new MeshBasicMaterial({
        map: logoTex,
        transparent: true,
        side: DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
      });
      const logoMesh = new Mesh(logoGeom, logoMat);
      // Center of the back of the backrest (X: center, Y: height, Z: back side)
      logoMesh.position.set(0.5, 1.8, -1.215);
      logoMesh.rotation.set(0, Math.PI, 0); // Face backwards
      object.add(logoMesh);
    }

    group.add(object);

    if (object.name === "carpet") {
      const currentMat = mat;
      object.renderOrder = -10;
      object.onBeforeRender = () => {
        currentMat.depthWrite = false;
      };

      object.onAfterRender = () => {
        currentMat.depthWrite = true;
      };
    }
  });

  scene.instance.add(group);
};

const tick = () => {
  group.visible = sceneWeights.hero > 0.001;

  if (objects?.chair) {
    objects.chair.rotation.copy(chairScrollRotation);
  }

  penguin.tick();
  music.tick();
};

const destroy = () => {
  gsap.ticker.remove(tick);
  shadow.destroy();
  //group.clear();
  //objects = null;
  desktops.destroy();
  mouse.destroy();
  penguin.destroy();
  music.destroy();
};

export const room = { init, destroy, group, chairScrollRotation };
