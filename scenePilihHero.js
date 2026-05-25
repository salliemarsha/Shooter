var scenePilihHero = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: "scenePilihHero" });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BGPilihPesawat", "BGPilihPesawat.png");
        this.load.image("ButtonMenu", "ButtonMenu.png");
        this.load.image("ButtonNext", "ButtonNext.png");
        this.load.image("ButtonPrev", "ButtonPrev.png");
        this.load.image("Pesawat1", "Pesawat1.png");
        this.load.image("Pesawat2", "Pesawat2.png");
    },
    create: function () {
        this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER, 'BGPilihPesawat');
        // Tambahkan logika pemilihan pesawat di sini
    },
    update: function () {},
});