let cells = document.querySelectorAll('.cell');
let turn = 'X';
let moves = 0;

// Записываем комбинации строками, чтобы 100% ничего не сломалось
let wins = ['012', '345', '678', '036', '147', '258', '048', '246'];

for (let i = 0; i < cells.length; i++) {
    cells[i].onclick = function() {
        if (this.innerHTML !== '') return;

        this.innerHTML = turn;
        moves++;

        for (let j = 0; j < wins.length; j++) {
            let a = wins[j][0];
            let b = wins[j][1];
            let c = wins[j][2];
            if (cells[a].innerHTML === turn && cells[b].innerHTML === turn && cells[c].innerHTML === turn) {
                alert('Победил ' + turn);
                location.reload();
                return;
            }
        }

        if (moves === 9) {
            alert('Ничья!');
            location.reload();
        }

        turn = (turn === 'X') ? 'O' : 'X';
    };
}
