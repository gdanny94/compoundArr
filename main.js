function compoundArray(a, b) {
  for (let i = 0; i < b.length; i++) {
    a.splice(i*2+1, 0, b[i]);
  }
  
  return a;
}

console.log(compoundArray([1,2,3],[4,5,6]))//