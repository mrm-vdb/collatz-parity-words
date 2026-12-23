'use strict';
// node collatz-proof.cjs. BigInt verification of near-critical repeated parity witnesses.
// No files, network, large orbit scans or randomness.
const insist = flag => { if (!flag) throw new Error('check failed'); };
const bits = n => n.toString(2).length;
const T = n => (n & 1n) ? (3n*n+1n)/2n : n/2n;
function upperWord(m) {
  let a=1n, b=1n, w=[];
  for(let j=1; j<=m; j++){
    b*=2n;
    const odd=a<b;
    if(odd)a*=3n;
    insist(a>b && a<3n*b);
    w.push(odd);
  }
  return w;
}
function coefficients(w) {
  let A=1n,B=1n,C=0n;
  for(const odd of w){
    if(odd){ A*=3n; C=3n*C+B; }
    B*=2n;
  }
  return {A,B,C};
}
function residue(w) {
  // At step j, adding 2^j toggles the parity of the jth iterate.
  let x=0n, y=0n, power=1n, gain=1n;
  for(const odd of w){
    if(Boolean(y&1n)!==odd){ x+=power; y+=gain; }
    insist(Boolean(y&1n)===odd);
    y=T(y); power*=2n;
    if(odd)gain*=3n;
  }
  return x;
}
function test(m,R) {
  const block=upperWord(m), w=Array(R).fill(block).flat(), N=w.length;
  const {A,B,C}=coefficients(block), M=1n<<BigInt(N), D=A-B;
  insist(A**BigInt(R)<=3n*B**BigInt(R));
  const r=residue(w);
  insist(0n<r && r<M && (D*r+C)%M===0n);
  insist((D*(r+1n)+C)%M!==0n); // deliberate one-unit perturbation
  for(let lift=1;lift<=3;lift++){
    const n=r+BigInt(lift)*M;
    let x=n;
    // Distinct residues modulo P certify distinct states. Exact values are not stored.
    const P=2305843009213693951n;
    const seen=new Set([n%P]);
    for(const odd of w){
      insist(Boolean(x&1n)===odd);
      x=T(x);
      insist(x>n && x<=9n*n+3n*BigInt(N));
      seen.add(x%P);
    }
    if(seen.size!==N+1)continue;
    insist((D*x+C)*B**BigInt(R)===(D*n+C)*A**BigInt(R));
    insist(D*n+C>=M);
    const floor=(M-C+D-1n)/D;
    insist(floor>0n && n>=floor);
    return {m,R,N,ones:block.filter(Boolean).length,lift,lowerBits:bits(floor),
            startBits:bits(n),distinct:seen.size};
  }
  throw new Error('no witness with distinct residues among first three lifts');
}
for(const [m,R] of [[3,8],[11,12],[19,70],[84,526],[103,30]]){
  console.log(test(m,R));
}