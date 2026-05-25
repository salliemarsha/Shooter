var sceneMenu = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: "sceneMenu" });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BGPlay", "BGPlay.png");
        this.load.image("Title", "Title.png");
        this.load.image("ButtonPlay", "ButtonPlay.png");
        this.load.image("ButtonSoundOn", "ButtonSoundOn.png");
        this.load.image("ButtonSoundOff", "ButtonSoundOff.png");
        this.load.image("ButtonMusicOn", "ButtonMusicOn.png");
        this.load.image("ButtonMusicOff", "ButtonMusicOff.png");
        this.load.audio("snd_menu", "music_menu.mp3");
        this.load.audio("snd_touchshooter", "fx_touch.mp3");
    },
    create: function () {
        // Melakukan pengisian nilai untuk variabel global
        X_POSITION = {
            'LEFT': 0,
            'CENTER': this.game.canvas.width / 2,
            'RIGHT': this.game.canvas.width
        };

        Y_POSITION = {
            'TOP': 0,
            'CENTER': this.game.canvas.height / 2,
            'BOTTOM': this.game.canvas.height
        };

        // Membuat tampilan
        // Menambahkan backdrop
        this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER, 'BGPlay');
        // Menambahkan judul game
        var titleGame = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER - 150, 'Title');
        // Menambahkan tombol play
        var buttonPlay = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER + 150, 'ButtonPlay');
        // Menjadikan tombol play bisa dikenai interaksi
        buttonPlay.setInteractive();

        // Menambahkan deteksi input klik mouse dan pergerakan pada mouse
        this.input.on('gameobjectover', function(pointer, gameObject) {
            if (gameObject == buttonPlay) {
                buttonPlay.setTint(0x999999);
            }
        }, this);

        this.input.on('gameobjectout', function(pointer, gameObject) {
            if (gameObject == buttonPlay) {
                buttonPlay.setTint(0xffffff);
            }
        }, this);

        this.input.on('gameobjectup', function(pointer, gameObject) {
            if (gameObject == buttonPlay) {
                buttonPlay.setTint(0xffffff);
                // Memanggil scene play untuk dijalankan
                this.scene.start("scenePlay");
            }
        }, this);
    },
    update: function () {},
});