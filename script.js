var isValid = function(s) {
    if(!/^[\[\]{}()]+$/.test(s)) {
        return false;
    }
     let stack = [];
     
    for (let word of s) {
      if (['(', '[', '{'].includes(word)) {
         stack.push(word);
      }  else if(stack.length === 0 && !['(', '[', '{'].includes(word)) {
          return false;
      } 
      
      if (stack[stack.length-1] === '(' && word === ')') {
        console.log(`${stack[stack.length-1]} je izbrisan`)
        stack.pop();
      } else if(stack[stack.length-1] === '[' && word === ']') {
        console.log(`${stack[stack.length-1]} je izbrisan`)
        stack.pop();
      } else if(stack[stack.length-1] === '{' && word === '}') {
        console.log(`${stack[stack.length-1]} je izbrisan`)
        stack.pop();
       }  else if(['}', ']', ')'].includes(word)) {
           return false;
       }
     }
    console.log(stack)
       if(stack.length !== 0) {
        return false
       } else {
    return true;
       }
}; 
console.log(isValid("()[]{}")); 
