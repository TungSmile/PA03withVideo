import { _decorator, Component, } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('DataManager')
export class DataManager extends Component {
    private static _instance: any = null;
    static getInstance<T>(): T {
        if (this._instance === null) {
            this._instance = new this()
        }
        return this._instance
    }

    static get instance() {
        return this.getInstance<DataManager>()
    }
    countDone: number = 0;
    countFail: number = 0;
    done: boolean = false;
    eff: any;
    mapGame: any = null;
    anim: boolean = true;

    taskMission = []; //3

    layer0 =
        [[-1, -1, -1, -1, -1],
        [-1, 4, -1, 0, -1],
        [-1, -1, -1, -1, -1],  //5  0,2,4,6,8
        [6, 4, -1, 0, 2],
        [0, -1, 8, -1, 4],
        [-1, 8, 2, 6, -1],
        [2, -1, 8, -1, 6]];
    layer1 =
        [[-1, -1, -1, -1],
        [-1, -1, -1, -1],
        [-1, -1, -1, -1],
        [-1, -1, -1, -1],
        [-1, -1, -1, -1],
        [-1, -1, -1, -1]];
    allLayer = [this.layer0, this.layer1];


    // 0 candy, 1 sand clock, 2 frog ,3 jejjy, 4 milk , 5 pencil , 6 rabit, 7 chôcilate, 8 soda
}

