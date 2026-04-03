function funcRovers(input) {
	const lines = input.trim().split('\n');

	// Plateau size
	const [maxX, maxY] = lines[0].split(' ').map(Number);

	let i = 1;

	const directions = ['N', 'E', 'S', 'W'];

	function moveRover(x, y, dir, instructions) {
		let directionIndex = directions.indexOf(dir);

		for (let cmd of instructions) {
			if (cmd === 'L') {
				directionIndex = (directionIndex + 3) % 4; // turn left
			} else if (cmd === 'R') {
				directionIndex = (directionIndex + 1) % 4; // turn right
			} else if (cmd === 'M') {
				let tempX = x;
				let tempY = y;

				if (directions[directionIndex] === 'N') tempY++;
				if (directions[directionIndex] === 'E') tempX++;
				if (directions[directionIndex] === 'S') tempY--;
				if (directions[directionIndex] === 'W') tempX--;

				// Boundary check
				if (tempX >= 0 && tempX <= maxX && tempY >= 0 && tempY <= maxY) {
					x = tempX;
					y = tempY;
				}
			}
		}

		return `${x} ${y} ${directions[directionIndex]}`;
	}

	const results = [];

	while (i < lines.length) {
		const [x, y, dir] = lines[i].split(' ');
		const instructions = lines[i + 1];

		const finalPosition = moveRover(Number(x), Number(y), dir, instructions);
		results.push(finalPosition);

		i += 2;
	}

	return results.join('\n');
}

// Example Input
const input = `5 5
1 2 N
LMLMLMLMM
3 3 E
MMRMMRMRRM`;

console.log(funcRovers(input));
