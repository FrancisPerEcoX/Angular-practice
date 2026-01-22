"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class EmployeeInformation {
    constructor(id, name, address) {
        this.address = address;
        this.name = name;
        this.id = id;
    }
}
let john = new EmployeeInformation(1, 'John', 'San pernandu');
class ChessPlayer {
}
let hikaru = new ChessPlayer();
hikaru.opening = "Modern Opening";
hikaru.name = "Hikaru Nakamura";
hikaru.rating = 2810;
let magnus = new ChessPlayer();
magnus.opening = "Queen's Gambit";
magnus.name = "Magnus Carlsen";
magnus.rating = 2840;
let wesley = new ChessPlayer();
wesley.opening = "King's pawn game";
wesley.name = "Wesley So";
wesley.rating = 2822;
console.log(magnus);
console.log(john);
//# sourceMappingURL=classes.js.map