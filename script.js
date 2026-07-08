// 1. Находим canvas
    const canvas = document.getElementById("renderCanvas");

    // 2. Создаём движок и сцену
    const engine = new BABYLON.Engine(canvas);
    const scene = new BABYLON.Scene(engine);

    // 3. Устанавливаем цвет фона
    scene.clearColor = new BABYLON.Color4(1, 0, 0, 0.4);

    // 4. Камера
    const camera = new BABYLON.FreeCamera("camera", new BABYLON.Vector3(0, 0, -10), scene);

    //5 Свет
    const light = new BABYLON.PointLight('light', new BABYLON.Vector3(10, 10, 0), scene);

    //6 Объект
    var box = BABYLON.MeshBuilder.CreateBox("box", {size: 3}, scene);
    // Вращение объекта
    box.rotation.x = -0.5
    box.rotation.y = -0.5
    // Материал объекта
    let boxMaterial = new BABYLON.StandardMaterial ("material", scene);
    boxMaterial.emissiveColor = new BABYLON.Color3(1, 1, 0);
    box.material = boxMaterial;

    // Обработка событий
    window.addEventListener("mousedown", () => {
        box.position.x -= 0.1;
    });

    // 5. Добавляем игровой цикл
    engine.runRenderLoop(function () {
        // Обновление сцены в цикле
        scene.render();
    });
    // 6. Адаптивность при ресайзе окна
    window.addEventListener("resize", function () {
        engine.resize();
    });