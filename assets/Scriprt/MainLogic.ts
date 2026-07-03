import { _decorator, AudioClip, AudioSource, BlockInputEvents, color, Color, Component, director, easing, EventTouch, find, instantiate, Label, log, logID, Node, physics, PolygonCollider2D, Prefab, Quat, sp, Sprite, SpriteFrame, tween, UIOpacity, UITransform, v3, Vec3, VideoPlayer, view } from 'cc';
import { DataManager } from './DataManager';
import { Config, UI } from './Phy_Group';
import super_html_playable from './plugin/super_html_playable';
import { Brick } from './model/Brick';
import { AdManager } from './AdManager';
const { ccclass, property } = _decorator;

@ccclass('MainLogic')
export class MainLogic extends Component {

    @property(Node)
    hand: Node = null;
    ads: Node;
    cVas: Node;
    isMove: boolean = false;
    item: Node;
    effHand: any;

    // setting for game
    @property({ type: [AudioClip] })
    sound: AudioClip[] = [];
    // @property({ type: [SpriteFrame] })
    // img: SpriteFrame[] = [];
    // @property
    // limitSlotTask: number = 0;
    // @property
    // conditionWin: number = 0;

    // node
    // @property(Node)
    // taskMissions: Node = null;
    // @property(Node)
    // gamePlay: Node = null;
    // @property(VideoPlayer)
    // videoPlayer = null;


    //pre
    // @property(Prefab)
    // preTaskMission: Prefab = null;
    // @property(Prefab)
    // brickPre: Prefab = null;
    // @property(Prefab)
    // layer: Prefab = null;
    // styleRenderPre: number = 1;

    game: Node;
    notEvent: boolean = true;
    tempBrick: Node = null;


    // @property({ type: [Color] })
    // listColor = []
    // effChangeTM = null;
    @property(Node)
    videoMain: Node = null;


    start() {
        let t = this;
        t.cVas = find('Canvas');
        t.ads = find('Canvas/Ads');
        t.game = find('Canvas/Game');
        // t.registerEvent();
        // t.activeHand();
        view.on("canvas-resize", () => {
            t.resize();
        });
        t.resize();
        t.cVas.on(Node.EventType.TOUCH_START, t.firstClick, t)

        // t.schedule(() => {
        //     t.changeThemeByTime();
        // }, 4);
        // t.scheduleOnce(() => {
        //     t.game.getChildByName("VideoPlayer").getComponent(VideoPlayer).play();
        // }, 2)
        this.animBtn();
    }

    effFight: any = null;
    animBtn() {
        let btn = this.game.getChildByPath("Race/race");
        // this.game.getChildByPath("Race/fight/fight");
        let time = 0.5;
        // let tempTween =
        let text = this.game.getChildByPath("Race/Label");
        let scale = 0.1
        tween(btn)
            .by(time, { scale: new Vec3(scale, scale, 1) })
            .by(time, { scale: new Vec3(-scale, -scale, 1) })
            .by(time, { scale: new Vec3(-scale, -scale, 1) })
            .by(time, { scale: new Vec3(scale, scale, 1) })
            .call(() => {
                this.animBtn();
            }).start();
        tween(text.getComponent(UIOpacity))
            .to(time * 2, { opacity: 0 })
            .to(time * 2, { opacity: 255 })
            .start();

    }

    count = 0;

    btnRace(e) {
        this.videoMain.getComponent(VideoPlayer).play();
        log("run1");
        this.count++;
        let n: Node = e.target;
        this.game.getChildByName("Race").active = false;
        this.scheduleOnce(() => {
            this.ads.active = true;
        }, 5)
        this.scheduleOnce(() => {
            DataManager.instance.countFail++
        }, 10)
        // if (this.count == 1) {
        //     tween(this.node)
        //         .delay(5)
        //         .call(() => {

        //             n.getChildByName("Label").getComponent(Label).string = "Fight";
        //             this.videoMain.getComponent(VideoPlayer).playbackRate = 0.5;
        //         })
        //         .delay(1)
        //         .call(() => {
        //             this.videoMain.getComponent(VideoPlayer).playbackRate = 0.25;
        //             n.active = true;
        //         })
        //         .delay(2)
        //         .call(() => {
        //             this.videoMain.getComponent(VideoPlayer).pause();
        //         })
        //         .start()
        // }

        // switch (this.count) {
        //     case 1:
        //         tween(this.node)
        //             .delay(5)
        //             .call(() => {
        //                 // n.active = true;
        //                 // n.getChildByName("Label").getComponent(Label).string = "Fight";
        //                 n.getChildByName("fight").active = true;
        //                 n.getChildByName("race").active = false;
        //                 this.videoMain.getComponent(VideoPlayer).playbackRate = 0.5;
        //             })
        //             .delay(1)
        //             .call(() => {
        //                 this.videoMain.getComponent(VideoPlayer).playbackRate = 0.25;
        //                 n.active = true;
        //                 this.animBtn();
        //             })
        //             .delay(2)
        //             .call(() => {
        //                 this.checkRunVideo()
        //             })
        //             .start()
        //         break;
        //     case 2:
        //         this.videoMain.getComponent(VideoPlayer).playbackRate = 1;
        //         this.clickFight = true;
        //         this.videoMain.getComponent(VideoPlayer).play();
        //         this.scheduleOnce(() => {
        //             DataManager.instance.countFail++
        //         }, 5)
        //         break;
        //     default:
        //         break;
        // }
    }

    clickFight: boolean = false;
    checkRunVideo() {
        if (!this.clickFight) {
            this.videoMain.getComponent(VideoPlayer).pause();
        }
    }

    // pickTest(event: Event, data: string) {
    //     let t = this;
    //     let time = 0
    //     switch (data) {
    //         case "cheo":
    //             t.styleRenderPre = 0;
    //             time = 1
    //             break;
    //         case "giua":
    //             t.styleRenderPre = 1;
    //             time = 2
    //             break;
    //         default:
    //             break;
    //     }
    //     t.game.getChildByName("forTest").destroy();
    //     t.setupLayerBrick();
    //     t.scheduleOnce(() => {
    //         t.notEvent = true;
    //     }, time)
    // }


    // effect change by done task
    // changeTheme(idTheme: number) {
    //     let t = this;
    //     let tempNode = null;
    //     let time = 2;
    //     let setColor = t.game.getChildByPath("header/tile").getComponent(Sprite);
    //     let newid = idTheme - 1;

    //     switch (idTheme) {
    //         case 1:
    //             tempNode = t.game.getChildByPath("bg/" + newid)
    //             break;
    //         case 2:
    //             tempNode = t.game.getChildByPath("bg/" + newid)
    //             break;

    //         default:
    //             return;
    //     }
    //     log("bg/" + newid)
    //     tween(tempNode.getComponent(UIOpacity))
    //         .to(time, { opacity: 0 })
    //         .call(() => {
    //             setColor.color = t.listColor[idTheme]
    //         })
    //         .start()

    // }

    numberTheme: number = 0;
    // effect change thme by every 5 second
    // changeThemeByTime() {
    //     let t = this;
    //     let time = 1.5;
    //     let setColor = t.game.getChildByPath("header/tile").getComponent(Sprite);
    //     let oldTheme = t.game.getChildByPath("bg/" + t.numberTheme);
    //     if (t.numberTheme >= t.listColor.length - 1) {
    //         t.numberTheme = 0;
    //     } else
    //         t.numberTheme++;
    //     let newTheme = t.game.getChildByPath("bg/" + t.numberTheme);
    //     // log(oldTheme.name + " to " + newTheme.name);
    //     tween(oldTheme.getComponent(UIOpacity))
    //         .to(time, { opacity: 0 })
    //         .call(() => {
    //             setColor.color = t.listColor[t.numberTheme]
    //         })
    //         .start()
    //     tween(newTheme.getComponent(UIOpacity))
    //         .to(time, { opacity: 255 })
    //         .call(() => {
    //         })
    //         .start()
    // }

    // function Task Mission

    // setupTaskMission() {
    //     let t = this;
    //     DataManager.instance.taskMission = new Array(Config.maxSlotTask).fill(-1);
    //     for (let i = 0; i < Config.maxSlotTask; i++) {
    //         let mis = instantiate(t.preTaskMission);
    //         DataManager.instance.taskMission[i] = i < t.limitSlotTask ? -1 : -2;
    //         mis.getChildByName('lock').active = i >= t.limitSlotTask;
    //         mis.getChildByName('cellBG').active = false;
    //         t.taskMissions.addChild(mis);
    //         mis.setPosition(new Vec3((i - Math.floor(Config.maxSlotTask / 2)) * UI.rangeTask, 0, 0));
    //     }

    // }
    // renderIconTaskMission() {
    //     let t = this;
    //     // that animtion need more action
    //     for (let i = 0; i < DataManager.instance.taskMission.length; i++) {
    //         let icon = t.taskMissions.children[i].getChildByPath("cellBG/icon");
    //         if (DataManager.instance.taskMission[i] > -1) {
    //             icon.getComponent(Sprite).spriteFrame = t.img[DataManager.instance.taskMission[i]];
    //             t.taskMissions.children[i].getChildByName('cellBG').active = true;
    //             t.taskMissions.children[i].getChildByName('lock').active = false;
    //         }
    //         if (DataManager.instance.taskMission[i] == -1) {
    //             t.taskMissions.children[i].getChildByName('cellBG').active = false;
    //         }
    //         if (DataManager.instance.taskMission[i] == -2) {
    //             t.taskMissions.children[i].getChildByName('lock').active = true;
    //             t.taskMissions.children[i].getChildByName('cellBG').active = false;
    //         }
    //         // t.taskMissions.children[i].getChildByPath("cellBG/icon").getComponent(Sprite).spriteFrame =
    //         //     DataManager.instance.taskMission[i] > -1 ? t.img[DataManager.instance.taskMission[i]] : null;
    //     }
    // }
    // addBrickToTaskMission(id: number) {
    //     let t = this;
    //     let caseOfBrick: number = -1;
    //     let countSameBrick = 0;
    //     let idSameBrickCloset = -1;
    //     let idEmpty = -1;
    //     let hasEmptySlot: boolean = false;
    //     for (let i = 0; i < DataManager.instance.taskMission.length; i++) {
    //         let item = DataManager.instance.taskMission[i];
    //         if (item === id) {
    //             countSameBrick++;
    //             idSameBrickCloset = i;
    //         }
    //         if (countSameBrick == 2) {
    //             // action clean brick in task
    //             caseOfBrick = 0;
    //             break;
    //         }
    //         if (item === -1) {
    //             idEmpty = i;

    //             if (countSameBrick === 0) {
    //                 // DataManager.instance.taskMission[i] = id;
    //                 // t.renderIconTaskMission();
    //                 // break;
    //                 caseOfBrick = 2;
    //             } else {
    //                 // add brick to closet same brick
    //                 caseOfBrick = 1;
    //             }
    //             if (i + 1 < DataManager.instance.taskMission.length) {
    //                 hasEmptySlot = DataManager.instance.taskMission[i + 1] == -1;
    //             }
    //             break;
    //         }
    //     }
    //     // add more logic
    //     switch (caseOfBrick) {
    //         case -1:
    //             // full slot
    //             DataManager.instance.countFail++;
    //             log("case 4");
    //             break;
    //         case 0:
    //             //have 2 same brick
    //             DataManager.instance.countDone++;
    //             // for (let i = idSameBrickCloset - 1; i < t.limitSlotTask - 2; i++) {
    //             //     let temp = DataManager.instance.taskMission[i + 2];
    //             //     DataManager.instance.taskMission[i] = DataManager.instance.taskMission[i + 2];
    //             //     DataManager.instance.taskMission[i + 1] = temp;
    //             // }
    //             for (let i = t.limitSlotTask - 1; i > idSameBrickCloset; i--) {
    //                 DataManager.instance.taskMission[i] = DataManager.instance.taskMission[i - 1]
    //             }
    //             log("case 0");

    //             tween(t.taskMissions)
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.animMoveBrick(idSameBrickCloset + 1)

    //                 })
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.renderIconTaskMission();
    //                 })
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.animationDoneTask(id, idSameBrickCloset);
    //                 })
    //                 .start()
    //             break;
    //         case 1:
    //             //have 1 same brick

    //             log("case 1")
    //             for (let i = t.limitSlotTask - 1; i > idSameBrickCloset; i--) {
    //                 DataManager.instance.taskMission[i] = DataManager.instance.taskMission[i - 1]
    //             }
    //             //5  1
    //             tween(t.taskMissions)
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.animMoveBrick(idSameBrickCloset + 1)
    //                 })
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.renderIconTaskMission();
    //                     if (!hasEmptySlot) {
    //                         DataManager.instance.countFail++;
    //                         log("case 1.1")
    //                     }
    //                 })
    //                 .start()
    //             break;
    //         case 2:
    //             // add new more
    //             DataManager.instance.taskMission[idEmpty] = id;
    //             log("case 2");
    //             tween(t.taskMissions)
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.animMoveBrick(idEmpty)
    //                 })
    //                 .delay(Config.timeAnimPick)
    //                 .call(() => {
    //                     t.renderIconTaskMission();
    //                     if (!hasEmptySlot) {
    //                         DataManager.instance.countFail++;
    //                         log("case 2.1")
    //                     }
    //                 })
    //                 .start()
    //             break;
    //         default:
    //             DataManager.instance.countFail++;
    //             log("case 3");
    //             break;
    //     }
    // }


    // animationDoneTask(typeBrick, idS) {
    //     let t = this;
    //     let activeEvent: boolean = false;
    //     // t.playSoundWhat(1);
    //     for (let i = 0; i < t.limitSlotTask; i++) {
    //         if (DataManager.instance.taskMission[i] == typeBrick) {
    //             activeEvent = true
    //             let temp = t.taskMissions.children[i].getChildByName('cellBG')
    //             tween(temp)
    //                 .to(Config.timeAnimDone, { scale: new Vec3(0.2, 0.2, 1), eulerAngles: new Vec3(0, 0, -100) })
    //                 .call(() => {
    //                     temp.setScale(new Vec3(0.8, 0.8, 1));
    //                     temp.setRotationFromEuler(new Vec3(0, 0, 0));
    //                     temp.active = false;
    //                 })
    //                 .start();

    //         }
    //         if (activeEvent) {
    //             if (i + 3 >= DataManager.instance.taskMission.length) {
    //                 DataManager.instance.taskMission[i] = -1;
    //                 continue;
    //             }
    //             let next3Step = DataManager.instance.taskMission[i + 3];
    //             if (next3Step == -2 || next3Step == -1) {
    //                 DataManager.instance.taskMission[i] = -1;
    //                 continue;
    //             }

    //             DataManager.instance.taskMission[i] = next3Step
    //         }
    //     }

    //     t.scheduleOnce(() => {
    //         t.renderIconTaskMission();
    //         // t.changeTheme(DataManager.instance.countDone)

    //     }, Config.timeAnimDone * 1.1)



    // }


    // function brick 

    // setupLayerBrick() {
    //     let t = this;
    //     for (let i = 0; i < DataManager.instance.allLayer.length; i++) {
    //         const layer = DataManager.instance.allLayer[i];
    //         let layerNode = instantiate(t.layer);
    //         layerNode.name = "layer" + i;
    //         layerNode.setPosition(new Vec3(0, 50, 0));
    //         t.gamePlay.addChild(layerNode);
    //         for (let row = 0; row < layer.length; row++) {
    //             for (let col = 0; col < layer[row].length; col++) {
    //                 let icon = layer[row][col]
    //                 if (icon >= 0) {
    //                     let brick = instantiate(t.brickPre);
    //                     let brickComp = brick.getComponent(Brick);
    //                     let pos = new Vec3(
    //                         i % 2 == 0 ? ((col - (Math.floor(Config.colEven / 2))) * UI.rangeBrick) - UI.rangeEven : ((col - (Config.colOdd / 2)) * UI.rangeBrick) + UI.rangeOdd,
    //                         i % 2 == 0 ? (((Math.floor(Config.rowEven / 2)) - row) * UI.rangeBrick) - UI.rangeEven : (((Math.floor(Config.rowOdd / 2)) - row) * UI.rangeBrick) - UI.rangeOdd,
    //                         0);
    //                     layerNode.addChild(brick);
    //                     brickComp.initBrick(i, row, col, 0, layer[row][col], t.img[icon]);
    //                     brick.setPosition(pos);
    //                     brick.on(Node.EventType.TOUCH_START, t.checkBrickCanMove, t);
    //                     let style = t.styleRender(row, col, i % 2 == 0);
    //                     t.animationBrickShowUp(brick, style.timeWait, style.timeAct, style.director);
    //                 }
    //             }
    //         }
    //     }
    // }


    // styleRender(row: number, col: number, isOdd: boolean = true) {
    //     let t = this;
    //     let rs = { timeWait: 0, timeAct: 0, director: 0 }

    //     switch (t.styleRenderPre) {
    //         // classic array
    //         case 0:
    //             rs.timeWait = (row + col) * 0.15;
    //             rs.timeAct = 0.3;
    //             rs.director = 1
    //             break;
    //         // slip to out side 
    //         case 1:
    //             rs.timeWait = Math.abs((isOdd ? (Math.floor(Config.colEven / 2) - col) : (Math.floor(Config.colEven / 2) - col))) * 0.3;
    //             rs.timeAct = 0.4;
    //             rs.director = ((isOdd ? (Math.floor(Config.colEven / 2) - col) : (Math.floor(Config.colEven / 2) - col))) >= 0 ? -1 : 1
    //             break;
    //         default:
    //             break;
    //     }

    //     return rs
    // }



    // animationBrickShowUp(brick: Node, wait: number, timeAction: number, direction: number = 0) {
    //     let t = this;
    //     // light swing and scale up by direction
    //     if (brick) {
    //         let bg = brick.getChildByName("bgBrick");
    //         let icon = brick.getChildByName("icon");
    //         bg.setRotationFromEuler(new Vec3(0, 0, 60 * direction));
    //         bg.setScale(0, 0, 0);
    //         // icon.setRotationFromEuler(new Vec3(0, 0, 30 * direction));
    //         icon.setScale(0, 0, 0);
    //         tween(bg)
    //             .delay(wait)
    //             .to(timeAction / 2, { scale: new Vec3(UI.scaleChildBrick, UI.scaleChildBrick, UI.scaleChildBrick), eulerAngles: new Vec3(0, 0, 30 * direction) })
    //             .to(timeAction / 2, { eulerAngles: new Vec3() })

    //             .call(() => { })
    //             .start()
    //         tween(icon)
    //             .delay(wait)
    //             .to(timeAction, { scale: new Vec3(UI.scaleChildBrick, UI.scaleChildBrick, UI.scaleChildBrick), eulerAngles: new Vec3() })
    //             .call(() => { })
    //             .start()
    //     }


    // }


    // checkBrickCanMove(e) {
    //     let t = this;
    //     if (!t.fc) {
    //         t.firstClick();
    //     }


    //     if (!t.notEvent) { return }
    //     if (DataManager.instance.done) {
    //         log("end game lock click")
    //         return
    //     }
    //     // t.playSoundWhat(0);
    //     let temp = e.target;
    //     let layer = temp.getComponent(Brick).layer;
    //     let row = temp.getComponent(Brick).x;
    //     let col = temp.getComponent(Brick).y;
    //     if (layer + 1 >= DataManager.instance.allLayer.length) {
    //         t.tempBrick = temp;
    //         DataManager.instance.allLayer[layer][row][col] = -1;
    //         t.addBrickToTaskMission(temp.getComponent(Brick).type);
    //         return;
    //     }
    //     let layerFront = DataManager.instance.allLayer[layer + 1]
    //     let topLeft = -1;
    //     let topRight = -1;
    //     let botLeft = -1;
    //     let botRight = -1;
    //     //check even or odd
    //     if (layer % 2 == 0) {
    //         topLeft = col == 0 || row == 0 ? -1 : layerFront[row - 1][col - 1];
    //         topRight = col >= Config.colOdd || row == 0 ? -1 : layerFront[row - 1][col];
    //         botLeft = row >= Config.rowOdd || col == 0 ? -1 : layerFront[row][col - 1];
    //         botRight = col >= Config.colOdd || row >= Config.rowOdd ? -1 : layerFront[row][col];
    //     } else {
    //         topLeft = layerFront[row][col];
    //         topRight = layerFront[row][col + 1];
    //         botLeft = layerFront[row + 1][col];
    //         botRight = layerFront[row + 1][col + 1];
    //     }
    //     if (topLeft + topRight + botLeft + botRight > -4) {
    //     } else {
    //         t.tempBrick = temp;
    //         DataManager.instance.allLayer[layer][row][col] = -1;
    //         t.addBrickToTaskMission(temp.getComponent(Brick).type);
    //     }
    // }

    // animMoveBrick(idTask: number = 0) {
    //     let t = this;
    //     if (t.tempBrick) {
    //         t.notEvent = false;
    //         t.gamePlay.addChild(t.tempBrick);
    //         let pos = t.taskMissions.children[idTask].worldPosition;// need check pos
    //         tween(t.tempBrick)
    //             .to(Config.timeAnimPick, { worldPosition: pos }, { easing: easing.quadInOut })
    //             .call(() => {
    //                 t.tempBrick.destroy();
    //                 t.tempBrick = null;
    //                 t.notEvent = true;
    //             })
    //             .start()

    //     } else {
    //         log('no brick');
    //     }
    // }


    // controll audio
    playSoundWhat(type: number) {
        let t = this
        switch (type) {
            case 0:
                t.game.getComponent(AudioSource).play();
                break;
            case 1:
                t.game.getChildByName("body").getComponent(AudioSource).play();
                break;
            default:
                break;
        }
    }

    fc: boolean = false;
    firstClick() {
        let t = this;
        t.stopHandTween();
        // DataManager.instance.playAudio(t.cVas, t.sound[2], 'loop')
        t.cVas.off(Node.EventType.TOUCH_START, t.firstClick, t)
        // t.videoPlayer.play();
        // t.cVas.getComponent(AudioSource).play();
        t.notEvent = true;
        t.fc = true;
        // t.game.getChildByName("VideoPlayer").getComponent(VideoPlayer).play();

    }
    resize() {
        const screenSize = view.getVisibleSize();
        // let logo = this.cVas.getChildByPath('Logo');
        // let btn = this.cVas.getChildByName('Button');
        // let baner = this.cVas.getChildByPath('Band');
        let btn = this.game.getChildByPath("Race/race");
        // let scaleBnt = btn.getScale()
        let text = this.game.getChildByPath("Race/Label");
        // let posText = text.getPosition();
        let width = screenSize.width;
        let height = screenSize.height;
        let ratio = width / height;
        if (width < height) {
            // btn.active = false;
            // doc
            // btn.setScale(scaleBnt);
            // text.setPosition(posText);
            // btn.setScale(scaleBnt.multiplyScalar(1.2));
            btn.getComponent(UITransform).setContentSize(165, 60);
            btn.setPosition(new Vec3(0, 0, 0));
            text.setScale(new Vec3(0.9, 0.9, 1));
            log("doc")
        } else {
            // btn.active = true;
            //ngang
            log("doc")
            text.setScale(new Vec3(1.5, 1.5, 1));
            btn.setPosition(new Vec3(0, -50, 0));
            btn.getComponent(UITransform).setContentSize(165 * 1.5, 60 * 1.5);

            // text.setPosition(posText.add(new Vec3(0, -50, 0)));
        }
    }



    // defaultBtn() {
    //     let t = this;
    //     this.ads.active = true
    // }

    update(deltaTime: number) {
        // if (DataManager.instance.countDone >= this.conditionWin
        //     || DataManager.instance.countFail >= 1
        // ) {
        //     this.ads.active = true
        //     if (!DataManager.instance.done) {
        //         DataManager.instance.done = true;
        //         // DataManager.instance.playAudio(this.node, this.cVas.getComponent(MainLogic).sound[1], 'noLoop');
        //         // this.EventNetWork();
        //         this.node.getComponent(AdManager).openAdUrl();
        //     }
        // }
        if (DataManager.instance.countFail >= 1) {
            this.ads.active = true;
            if (!DataManager.instance.done) {
                DataManager.instance.done = true;
                this.node.getComponent(AdManager).openAdUrl();
            }
        }
    }


    fristHint: boolean = false;
    activeHand() {
        let t = this;
        // action  hint 
        let time = t.fristHint ? 1 : 0.5;
        let nodeE1: Node = find("Canvas/Game/nextStage")
        let nodeE: Node = find("Canvas/Game/hintS")
        let nodeS: Node = find('Canvas/Game/cua')
        let posEnd1 = nodeE1.position;
        let posEnd = nodeE.position;
        let posStart = nodeS.position;
        t.hand.setPosition(posStart.x, posStart.y, posStart.z);
        t.hand.active = t.fristHint;
        t.fristHint = true;
        let eff = tween()
            .by(time / 2, { scale: new Vec3(-0.03, -0.03, - 0.03) })
            .to(time / 5, { position: new Vec3(posStart.x, posStart.y, posStart.z) })
            .call(() => {
                t.hand.getChildByName('m').active = true;
            })
            .by(time / 2, { scale: new Vec3(0.03, 0.03, 0.03) })

        let eff1 = tween()
            .to(time / 2, { position: new Vec3(posEnd.x, posEnd.y, posEnd.z) })

        let eff2 = tween()
            .by(time / 4, { scale: v3(0.01, 0.01, 0.01) })
            .by(time / 4, { scale: v3(-0.01, -0.01, - 0.01) })
            .call(() => {
                t.hand.getChildByName('m').active = false;
            })
            .to(time / 2, { position: new Vec3(posEnd1.x, posEnd1.y, posEnd1.z) })
            .call(() => {
                t.hand.getChildByName('n').active = true;
            })
            .delay(time / 2)
            .call(() => {
                t.hand.getChildByName('n').active = false;
            })
            .call(() => {
                this.hand.active = false;

            })

        this.effHand = tween(this.hand)
            .sequence(
                eff,
                eff1,
                eff2,
                tween().call(() => {
                    t.activeHand();
                })
            )
            .start();
    }
    stopHandTween() {
        if (this.effHand) {
            this.effHand.stop();
            this.effHand = null;
            this.hand.active = false;
        }
    }
    EventNetWork() {
        super_html_playable.game_end();
        super_html_playable.download();
    }
}

