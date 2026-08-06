(async () => {

    // создаем Pixi
    const app = new PIXI.Application({
        resizeTo: window,
        transparent: true,
        antialias: true
    });

    document.getElementById("live2d-container")
        .appendChild(app.view);

    // загружаем модель
    const model = await PIXI.live2d.Live2DModel.from(
        "https://vikachan36-glitch.github.io/Vivian/Vivienmoc/Vivien.model3.json"
    );

    app.stage.addChild(model);

    model.scale.set(0.25);

    model.x = window.innerWidth * 0.82;
    model.y = window.innerHeight * 0.98;

    model.anchor.set(0.5,1);

    // idle

    model.motion("Idle");

    // ищем ВСЕ кнопки

    const buttons = document.querySelectorAll(".knopka");

    buttons.forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            model.motion("Hover");

        });

        button.addEventListener("mouseleave",()=>{

            model.motion("Idle");

        });

    });

})();
