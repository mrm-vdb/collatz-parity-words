# Repeated parity words in finite Collatz paths

There are finite positive Collatz paths which stay above their starting value, visit no state twice, and repeat the same near-balanced parity block many times. One explicit example has 44,184 steps: a block of length 84 with 53 odd inputs repeats 526 times. This says nothing about whether that starting value eventually reaches 1. The examples below use different starting values.

Use the shortcut map T(n)=n/2 for even n and T(n)=(3n+1)/2 for odd n. Near-balanced means that 3^s/2^m is close to 1, where m is the block length and s counts its odd steps.

## Constructing a path

Put q=log(2)/log(3). At position j in a block use the bit ceil(qj)-ceil(q(j-1)), with 1 for an odd input. Thus J_j=ceil(qj) for each block prefix. If epsilon=ceil(qm)-qm, repeat this block R times with R*epsilon at most 1, and set N=mR. The slope P_j=3^(number of odd steps so far)/2^j lies strictly above 1 and at most 9 for every nonempty prefix: its log to base 3 is the sum of at most R complete-block gains epsilon and a partial-block gain strictly below 1. Set P_0=1.

Every prescribed N-bit parity word specifies one residue modulo 2^N. Inductively, after j steps adding 2^j to the starting value preserves the preceding bits but adds an odd power of 3 to the current state, toggling its parity. For any positive lift n of the required residue the affine recurrence gives

    T^j(n) = P_j * (n + sum over odd steps i<j of 1/(3*P_i)).

Here i starts at zero. In particular n < T^j(n) <= 9n+3N. The slopes at two distinct times cannot agree: it would make a positive power of 2 a power of 3. So a collision between those two times rules out at most one starting value. Among any binom(N+1,2)+1 distinct positive lifts one therefore gives a path without collisions.

For one fixed block write T^m(x)=(A*x+C)/B on its parity class, with A=3^s, B=2^m and D=A-B. Iterating and rearranging gives

    B^R * (D*T^N(n)+C) = A^R * (D*n+C).

Since A is odd, 2^N divides D*n+C. It is positive here, giving n >= (2^N-C)/D. Thus a long finite segment of this kind can require an enormous starting value. Since q is irrational there are arbitrarily large m with epsilon arbitrarily small. Taking R=floor(1/epsilon) makes the repeat count unbounded along a family of finite paths, not along one fixed trajectory.

## Reproduce the five examples

    node collatz-proof.cjs

The script uses integer arithmetic and needs no packages. It checks every parity, both excursion inequalities, the affine identity and the starting residue. It certifies the absence of collisions by checking that the visited integers have distinct residues modulo 2^61-1.

| Block length | Odd steps per block | Repeats | Steps | Starting bit length |
|---:|---:|---:|---:|---:|
| 3 | 2 | 8 | 24 | 25 |
| 11 | 7 | 12 | 132 | 133 |
| 19 | 12 | 70 | 1,330 | 1,331 |
| 84 | 53 | 526 | 44,184 | 44,185 |
| 103 | 65 | 30 | 3,090 | 3,091 |

For related discussion of the fixed-point congruence, see [this question on repeated Collatz blocks](https://math.stackexchange.com/questions/5156044/). No priority claim is made for the identity or the construction.
