export const createScene = function () {
  var scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.98, 0.99, 1, 1);

  var camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 2.4, 14, new BABYLON.Vector3(0, 1.5, 0), scene);
  camera.attachControl(canvas, true);

  var light = new BABYLON.HemisphericLight("hemi", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.85;

  var point = new BABYLON.PointLight("point", new BABYLON.Vector3(2, 6, -2), scene);
  point.intensity = 70;

  var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 12, height: 12 }, scene);
  var groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
  groundMaterial.diffuseColor = new BABYLON.Color3(0.92, 0.95, 1);
  ground.material = groundMaterial;

  var positions = [-3.4, 0, 3.4];
  var colors = [
    new BABYLON.Color3(0.12, 0.34, 0.85),
    new BABYLON.Color3(0.34, 0.65, 0.98),
    new BABYLON.Color3(0.15, 0.23, 0.42)
  ];

  for (var i = 0; i < positions.length; i++) {
    var sphere = BABYLON.MeshBuilder.CreateSphere("sphere" + i, { diameter: 2.1, segments: 32 }, scene);
    sphere.position.x = positions[i];
    sphere.position.y = 1.2;

    var material = new BABYLON.StandardMaterial("sphereMaterial" + i, scene);
    material.diffuseColor = colors[i];
    material.specularColor = new BABYLON.Color3(0.9, 0.9, 0.9);
    material.specularPower = 64;
    sphere.material = material;
  }

  return scene;
};
