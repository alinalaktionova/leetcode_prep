
/**
 * Processes input where:
 *  - '#' = backspace (delete last typed char)
 *  - '@' = redo (restore last deleted char)
 * Any other character is typed literally.
 * 
 **/

const processStringWithUndoRedo = (str) => {
    const stack = [];
    let undoStack = [];

    for(const char of str) {
        if(char == "#") {
            if(stack.length) {
                undoStack.push(stack.pop());
            }
        } else if(char == '@') {
            if(undoStack.length) {
                stack.push(undoStack.pop());
            }
        } else {
            stack.push(char);
            undoStack = [];
        }
    }

    return stack.join('');
}

// Test cases
const undoRedoTestCases = [
    {
        name: 'Case 1: Basic undo',
        str: 'abc#',
        expected: 'ab'
    },
    {
        name: 'Case 2: Basic redo',
        str: 'abc#@',
        expected: 'abc'
    },
    {
        name: 'Case 3: Multiple undos',
        str: 'abcd###',
        expected: 'a'
    },
    {
        name: 'Case 4: Undo then redo',
        str: 'abc##@@',
        expected: 'abc'
    },
    {
        name: 'Case 5: New char clears redo stack',
        str: 'abc#d@',
        expected: 'abd'  // undo c, add d, @ does nothing (redo stack cleared)
    },
    {
        name: 'Case 6: Undo on empty stack',
        str: '###abc',
        expected: 'abc'
    },
    {
        name: 'Case 7: Redo on empty undo stack',
        str: 'abc@@@',
        expected: 'abc'
    },
    {
        name: 'Case 8: Complex sequence',
        str: 'ab#c#d@@',
        expected: 'ad'  // ab -> a -> ac (clears undo) -> a -> ad (clears undo) -> @@ no effect
    },
    {
        name: 'Case 9: All undone',
        str: 'abc###',
        expected: ''
    },
    {
        name: 'Case 10: Interleaved operations',
        str: 'a#@b#@c',
        expected: 'abc'  // a -> '' -> a -> ab -> a -> ab -> abc
    }
];

for (const tc of undoRedoTestCases) {
    const result = processStringWithUndoRedo(tc.str);
    const passed = result === tc.expected;
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Input:    "${tc.str}"`);
        console.log(`  Expected: "${tc.expected}"`);
        console.log(`  Got:      "${result}"`);
    }
}