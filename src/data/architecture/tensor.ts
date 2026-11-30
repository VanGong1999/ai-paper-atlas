export function tensorElements(tokens:number,heads:number){return Array.from({length:tokens*heads*2},(_,i)=>({token:Math.floor(i/(heads*2)),head:Math.floor(i/2)%heads,dim:i%2,value:i+1}))}
