import { createLoader, transform } from "../utils.ts";
const load = createLoader(import.meta.url);

enum Rotation {
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

interface RotationInstruction {
  rotation: Rotation;
  amount: number;
}

export function getDoorPassword(inputList: string): number {
  let zeroPositionCount = 0;
  
  const START_POSITION = 50;
  let position = START_POSITION;

  const instructions = transform(inputList, (row: string): RotationInstruction => {
    const rotation = row.at(0) === "L" ? Rotation.LEFT : Rotation.RIGHT;
    const amount = parseInt(row.slice(1));

    return {
      rotation,
      amount,
    }
  });

  // console.log("Position of Dial:", position);
  instructions.forEach(instruction => {
    if (instruction.rotation === Rotation.LEFT) {
      position -= instruction.amount;
    }
    if (instruction.rotation === Rotation.RIGHT) {
      position += instruction.amount;
    }

    let possiblyWrongPosition = position;
    
    position = position % 100;
    // % in JavaScript is not modulus but remainder
    // so -352 % 100 is not actually 48 but -52
    // → 100 has to be added to get the positive number
    if (position < 0) {
      position = position + 100;
    }
  
    // console.debug("Position of Dial after rotation:", position);
    if (position !== possiblyWrongPosition) {
      // console.debug("Position was actually", possiblyWrongPosition);
    }

    if (position === 0) {
      zeroPositionCount++;
      // console.debug("Position is exactly 0, increase count")
    }
  })
  
  return zeroPositionCount;
}

if (import.meta.main) {
  console.log("Password for Example Input is", getDoorPassword(load("example")));
  console.log("Password for Input 1 is", getDoorPassword(load("input1")));
  // console.log("Password for Input 2 is", getDoorPassword(load("input2")));
}
