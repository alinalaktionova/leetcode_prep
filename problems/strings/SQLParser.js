/**
 * Remove SQL Comments
    Given a SQL query as a string, remove all SQL line comments.
    A line comment starts with -- and continues until the end of the current line.
    Return the cleaned SQL string.

    Input:
    SELECT * FROM users -- users table selected
    WHERE users.name="David" -- user name select

    Output:
    SELECT * FROM users 
    WHERE users.name="David" 
 */

// Clarifications
// - The input is a single string and may contain multiple lines separated by \n.
// - A comment starts at -- and ends right before the newline, or at the end of the input.
// - Preserve newlines in the output.
// - Preserve all non-comment characters exactly as they appear.
// - In the follow-up version, quoted strings must be preserved as-is.

const removeSqlComments = (sql) => {
    let result = "";
    let insideSingleQuote = false;
    let insideDoubleQuote = false;

    for(let i = 0; i < sql.length; i++) {
        const char = sql[i];
        const nextChar = sql[i + 1];
        const prevChar = sql[i - 1];

        const isInsideComment = !insideSingleQuote && !insideDoubleQuote && char + nextChar === '--';
        const isSingleQuote = !insideSingleQuote && char === "'" && prevChar !== '\\';
        const isDoubleQuote = !insideDoubleQuote && char === '"' && prevChar !== '\\';
        
        if(isInsideComment) {
            while(i < sql.length && sql[i] !== '\n') {
                i++;
            }

            if(i < sql.length && sql[i] === '\n') {
                result += '\n';
            }

            continue;
        }

        if(isSingleQuote) {
            insideSingleQuote = !insideSingleQuote;
            result += char;
            continue;
        }

        if(isDoubleQuote) {
            insideDoubleQuote = !insideDoubleQuote;
            result += char;
            continue;
        }

        result += char;
    }
    return result;
}