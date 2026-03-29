export const createScene = function () {
  var scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.97, 0.98, 1, 1);

  var camera = new BABYLON.ArcRotateCamera("camera", Math.PI / 2, Math.PI / 3, 12, BABYLON.Vector3.Zero(), scene);
  camera.attachControl(canvas, true);

  var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.95;

  var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 10, height: 10 }, scene);
  var groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
  groundMaterial.diffuseColor = new BABYLON.Color3(0.9, 0.94, 1);
  ground.material = groundMaterial;

  var colors = [
    new BABYLON.Color3(0.12, 0.34, 0.85),
    new BABYLON.Color3(0.23, 0.51, 0.96),
    new BABYLON.Color3(0.38, 0.65, 0.98)
  ];

  var boxes = [];
  for (var i = 0; i < 3; i++) {
    var box = BABYLON.MeshBuilder.CreateBox("box" + i, { size: 1.3 }, scene);
    box.position.y = 1.1;
    var material = new BABYLON.StandardMaterial("material" + i, scene);
    material.diffuseColor = colors[i];
    box.material = material;
    boxes.push(box);
  }

  scene.onBeforeRenderObservable.add(function () {
    var time = performance.now() * 0.001;
    for (var i = 0; i < boxes.length; i++) {
      var angle = time + (Math.PI * 2 * i) / boxes.length;
      boxes[i].position.x = Math.cos(angle) * 3;
      boxes[i].position.z = Math.sin(angle) * 3;
      boxes[i].rotation.y += 0.015;
      boxes[i].rotation.x += 0.01;
    }
  });

  return scene;
};
