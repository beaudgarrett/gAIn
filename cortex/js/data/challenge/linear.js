const r = String.raw;

export const PROBLEMS = [
  // ───────────────────────── Level 1 ─────────────────────────
  {
    id: "lin-01", d: "linear", level: 1,
    concept: "rank-one matrices",
    title: "Sixth power of a lopsided matrix",
    statement: r`Let $$A = \begin{pmatrix} 2 & -1 & 1 \\ 4 & -2 & 2 \\ 6 & -3 & 3 \end{pmatrix}.$$ Find the trace of $A^6$.`,
    answer: { kind: "number", value: 729 },
    answerTex: r`3^6 = 729`,
    hints: [
      r`Before multiplying anything, compare the rows of $A$ with one another.`,
      r`Every row is a multiple of $(2,-1,1)$, so $A = uv^{T}$ with $u = (1,2,3)^{T}$ and $v = (2,-1,1)^{T}$. What is $A^2$ in terms of $A$?`,
      r`$A^2 = u(v^{T}u)v^{T} = 3A$, hence $A^6 = 3^5 A$.`,
    ],
    solution: [
      r`The rows of $A$ are $1$, $2$ and $3$ times $(2,-1,1)$, so $A = uv^{T}$ with $u = (1,2,3)^{T}$ and $v = (2,-1,1)^{T}$.`,
      r`Then $A^2 = u\,(v^{T}u)\,v^{T} = (v^{T}u)\,A$, and $v^{T}u = 2 - 2 + 3 = 3$, so $A^2 = 3A$.`,
      r`By induction $A^k = 3^{k-1}A$ for all $k \ge 1$; in particular $A^6 = 3^5 A = 243A$.`,
      r`Since $\operatorname{tr} A = 2 - 2 + 3 = 3$, we get $\operatorname{tr}(A^6) = 243 \cdot 3 = 729$.`,
    ],
    alternatives: [
      { title: "Via eigenvalues", text: r`$A$ has rank $1$, so $0$ is an eigenvalue of multiplicity at least $2$, and the third eigenvalue equals $\operatorname{tr} A = 3$. The eigenvalues of $A^6$ are therefore $3^6, 0, 0$ and its trace is $729$.` },
    ],
  },
  {
    id: "lin-02", d: "linear", level: 1,
    concept: "trace and determinant",
    title: "Two numbers determine a third",
    statement: r`A real $2 \times 2$ matrix $A$ satisfies $\operatorname{tr}(A) = 4$ and $\operatorname{tr}(A^2) = 10$. Find $\operatorname{tr}(A^3)$.`,
    answer: { kind: "number", value: 28 },
    answerTex: r`28`,
    hints: [
      r`You cannot recover $A$ itself, but a $2 \times 2$ matrix satisfies a quadratic equation whose coefficients are simple invariants of $A$.`,
      r`$A^2 - (\operatorname{tr}A)\,A + (\det A)\,I = 0$. Take the trace of this identity to find $\det A$.`,
      r`$\det A = 3$, so $A^2 = 4A - 3I$. Multiply by $A$ and take the trace again.`,
    ],
    solution: [
      r`By the Cayley–Hamilton theorem, $A^2 - 4A + dI = 0$, where $d = \det A$.`,
      r`Taking traces: $10 - 4 \cdot 4 + 2d = 0$, so $d = 3$.`,
      r`Multiplying $A^2 = 4A - 3I$ by $A$ gives $A^3 = 4A^2 - 3A$.`,
      r`Taking traces: $\operatorname{tr}(A^3) = 4 \cdot 10 - 3 \cdot 4 = 28$.`,
    ],
    alternatives: [
      { title: "Via eigenvalues", text: r`If $\lambda, \mu$ are the (possibly complex) eigenvalues, then $\lambda + \mu = 4$ and $\lambda^2 + \mu^2 = 10$, so $\lambda\mu = \tfrac{16 - 10}{2} = 3$. Hence $\{\lambda,\mu\} = \{1,3\}$ and $\operatorname{tr}(A^3) = 1 + 27 = 28$.` },
    ],
  },
  {
    id: "lin-03", d: "linear", level: 1,
    concept: "rank-nullity",
    title: "A map on matrices",
    statement: r`Let $D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ and let $V$ be the $9$-dimensional space of real $3 \times 3$ matrices. Define the linear map $T : V \to V$ by $T(X) = DX - XD$. Find the rank of $T$.`,
    answer: { kind: "number", value: 4 },
    answerTex: r`4`,
    hints: [
      r`Write $X = (x_{ij})$ and work out what $T$ does to a single entry $x_{ij}$.`,
      r`If $D = \operatorname{diag}(d_1,d_2,d_3)$ then the $(i,j)$ entry of $DX - XD$ is $(d_i - d_j)\,x_{ij}$.`,
      r`$T(X) = 0$ exactly when $x_{ij} = 0$ whenever $d_i \ne d_j$. Count the free entries of such $X$, then subtract from $9$.`,
    ],
    solution: [
      r`Write $D = \operatorname{diag}(d_1,d_2,d_3)$ with $(d_1,d_2,d_3) = (1,1,2)$. The $(i,j)$ entry of $DX$ is $d_i x_{ij}$ and that of $XD$ is $d_j x_{ij}$, so $T(X)_{ij} = (d_i - d_j)\,x_{ij}$.`,
      r`Hence $T(X) = 0$ if and only if $x_{ij} = 0$ for every pair with $d_i \ne d_j$, i.e. for $(i,j) \in \{(1,3),(2,3),(3,1),(3,2)\}$.`,
      r`The kernel therefore consists of the matrices with those four entries zero and the other five entries arbitrary, so $\dim\ker T = 5$.`,
      r`By the rank–nullity theorem, $\operatorname{rank} T = 9 - 5 = 4$.`,
    ],
    alternatives: [
      { title: "Describing the image directly", text: r`In the basis of matrix units $E_{ij}$ we have $T(E_{ij}) = (d_i - d_j)E_{ij}$, so $T$ is diagonal in this basis with exactly four non-zero diagonal entries ($\pm 1$ on $E_{13},E_{23},E_{31},E_{32}$). Its rank is $4$.` },
    ],
  },
  {
    id: "lin-04", d: "linear", level: 1,
    concept: "diagonalisation",
    title: "A corner of a tenth power",
    statement: r`Let $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Find the top-right entry of $A^{10}$.`,
    answer: { kind: "number", value: 29524 },
    answerTex: r`\frac{3^{10}-1}{2} = 29524`,
    hints: [
      r`Look for vectors that $A$ merely stretches; on those, the tenth power is easy.`,
      r`$A(1,1)^{T} = 3(1,1)^{T}$ and $A(1,-1)^{T} = (1,-1)^{T}$. Write $(0,1)^{T}$ as a combination of these two vectors.`,
      r`$(0,1)^{T} = \tfrac12(1,1)^{T} - \tfrac12(1,-1)^{T}$, so $A^{10}(0,1)^{T} = \tfrac12 3^{10}(1,1)^{T} - \tfrac12(1,-1)^{T}$. Read off the first coordinate.`,
    ],
    solution: [
      r`We have $A(1,1)^{T} = 3\,(1,1)^{T}$ and $A(1,-1)^{T} = (1,-1)^{T}$, so $A$ has eigenvalues $3$ and $1$ with these eigenvectors.`,
      r`The top-right entry of $A^{10}$ is the first coordinate of $A^{10}e_2$, where $e_2 = (0,1)^{T} = \tfrac12(1,1)^{T} - \tfrac12(1,-1)^{T}$.`,
      r`Therefore $A^{10}e_2 = \tfrac12\,3^{10}\,(1,1)^{T} - \tfrac12\,(1,-1)^{T}$, whose first coordinate is $\tfrac12(3^{10} - 1)$.`,
      r`Since $3^{10} = 59049$, the entry is $\tfrac{59048}{2} = 29524$.`,
    ],
    alternatives: [
      { title: "Binomial expansion", text: r`Write $A = 2I + S$ with $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and $S^2 = I$. Then $A^{10} = \sum_k \binom{10}{k}2^{10-k}S^k$, and the off-diagonal entry collects the odd $k$: $\sum_{k \text{ odd}}\binom{10}{k}2^{10-k} = \tfrac12\big((2+1)^{10} - (2-1)^{10}\big) = 29524$.` },
    ],
  },
  {
    id: "lin-05", d: "linear", level: 1,
    concept: "norms and inner products",
    title: "Three vectors that cancel",
    statement: r`Vectors $a, b, c \in \mathbb{R}^n$ satisfy $a + b + c = 0$ and have lengths $|a| = 2$, $|b| = 3$, $|c| = 4$. Find $|a - b|$.`,
    answer: { kind: "number", value: Math.sqrt(10) },
    answerTex: r`\sqrt{10}`,
    hints: [
      r`The condition $a + b + c = 0$ tells you the length of one particular combination of $a$ and $b$.`,
      r`$|a + b| = |-c| = 4$. Expand $|a+b|^2$ to find $a \cdot b$.`,
      r`$16 = 4 + 9 + 2\,a\cdot b$ gives $a \cdot b = \tfrac32$; now expand $|a-b|^2 = |a|^2 + |b|^2 - 2\,a\cdot b$.`,
    ],
    solution: [
      r`Since $a + b = -c$, we have $|a+b|^2 = |c|^2 = 16$.`,
      r`Expanding, $|a+b|^2 = |a|^2 + 2\,a\cdot b + |b|^2 = 13 + 2\,a\cdot b$, so $a\cdot b = \tfrac32$.`,
      r`Then $|a-b|^2 = |a|^2 - 2\,a\cdot b + |b|^2 = 4 - 3 + 9 = 10$, so $|a-b| = \sqrt{10}$.`,
    ],
    alternatives: [
      { title: "Parallelogram law", text: r`$|a+b|^2 + |a-b|^2 = 2|a|^2 + 2|b|^2 = 26$ and $|a+b|^2 = |c|^2 = 16$, so $|a-b|^2 = 10$.` },
    ],
  },
  {
    id: "lin-06", d: "linear", level: 1,
    concept: "low-rank decomposition",
    title: "A table of squares",
    statement: r`Let $A$ be the $6 \times 6$ matrix whose $(i,j)$ entry is $(i+j)^2$ for $1 \le i,j \le 6$. Find the rank of $A$.`,
    answer: { kind: "number", value: 3 },
    answerTex: r`3`,
    hints: [
      r`Expand the formula for the entries and think about how each column depends on the row index $i$.`,
      r`$(i+j)^2 = i^2 + 2j\cdot i + j^2\cdot 1$, so column $j$ is a combination of the three fixed vectors $(i^2)_i$, $(i)_i$ and $(1)_i$.`,
      r`That gives rank at most $3$. To see it is exactly $3$, check that some $3\times 3$ submatrix, e.g. the top-left one, has non-zero determinant.`,
    ],
    solution: [
      r`Let $s = (1,4,9,16,25,36)^{T}$, $w = (1,2,3,4,5,6)^{T}$ and $\mathbf{1} = (1,\dots,1)^{T}$. Since $(i+j)^2 = i^2 + 2ij + j^2$, column $j$ of $A$ equals $s + 2j\,w + j^2\,\mathbf{1}$.`,
      r`So every column lies in $\operatorname{span}\{s, w, \mathbf{1}\}$, and $\operatorname{rank} A \le 3$.`,
      r`For the reverse inequality consider the top-left $3 \times 3$ block $\begin{pmatrix} 4 & 9 & 16 \\ 9 & 16 & 25 \\ 16 & 25 & 36 \end{pmatrix}$. Its determinant is $4(576-625) - 9(324-400) + 16(225-256) = -196 + 684 - 496 = -8 \ne 0$.`,
      r`A non-vanishing $3 \times 3$ minor gives $\operatorname{rank} A \ge 3$. Hence $\operatorname{rank} A = 3$.`,
    ],
    alternatives: [
      { title: "Differences of rows", text: r`Row $i{+}1$ minus row $i$ has entries $2(i+j)+1$, and the second differences of the rows are the constant row $(2,2,\dots,2)$; third differences vanish. So all rows lie in the span of row $1$, the first difference $(2j+3)_j$ and the constant row, which are linearly independent: the rank is $3$.` },
    ],
  },

  // ───────────────────────── Level 2 ─────────────────────────
  {
    id: "lin-07", d: "linear", level: 2,
    concept: "trace and determinant",
    title: "Three traces",
    statement: r`A real $3 \times 3$ matrix $A$ satisfies $$\operatorname{tr}(A) = 0, \qquad \operatorname{tr}(A^2) = 14, \qquad \operatorname{tr}(A^3) = 18.$$ Find $\det A$.`,
    answer: { kind: "number", value: 6 },
    answerTex: r`6`,
    hints: [
      r`The three given numbers are symmetric functions of the eigenvalues of $A$. So is the quantity you want.`,
      r`$A$ satisfies its own characteristic equation $A^3 - e_1A^2 + e_2A - e_3I = 0$, where $e_1 = \operatorname{tr}A$ and $e_3 = \det A$. First find $e_2$ from $\operatorname{tr}(A)$ and $\operatorname{tr}(A^2)$.`,
      r`$e_2 = \tfrac12\big((\operatorname{tr}A)^2 - \operatorname{tr}(A^2)\big) = -7$. Taking the trace of $A^3 - 7A - e_3 I = 0$ gives $18 - 0 - 3e_3 = 0$.`,
    ],
    solution: [
      r`Let $\lambda_1,\lambda_2,\lambda_3$ be the complex eigenvalues of $A$, and let $e_1 = \sum\lambda_i$, $e_2 = \sum_{i<j}\lambda_i\lambda_j$, $e_3 = \lambda_1\lambda_2\lambda_3 = \det A$. The characteristic polynomial is $x^3 - e_1x^2 + e_2x - e_3$.`,
      r`We have $e_1 = \operatorname{tr}A = 0$ and $\operatorname{tr}(A^2) = \sum\lambda_i^2 = e_1^2 - 2e_2$, so $14 = -2e_2$ and $e_2 = -7$.`,
      r`By the Cayley–Hamilton theorem, $A^3 - 7A - e_3I = 0$.`,
      r`Taking the trace: $18 - 7\cdot 0 - 3e_3 = 0$, hence $\det A = e_3 = 6$.`,
      r`(Check: the characteristic polynomial is $x^3 - 7x - 6 = (x+1)(x+2)(x-3)$, and indeed $1 + 4 + 9 = 14$, $-1 - 8 + 27 = 18$.)`,
    ],
    alternatives: [
      { title: "A cubic identity", text: r`For any numbers, $\lambda_1^3+\lambda_2^3+\lambda_3^3 - 3\lambda_1\lambda_2\lambda_3 = (\lambda_1+\lambda_2+\lambda_3)(\lambda_1^2+\lambda_2^2+\lambda_3^2 - \lambda_1\lambda_2-\lambda_2\lambda_3-\lambda_3\lambda_1)$. The right-hand side is $0$ because $\operatorname{tr}A = 0$, so $18 = 3\det A$.` },
    ],
  },
  {
    id: "lin-08", d: "linear", level: 2,
    concept: "minimal polynomial",
    title: "A matrix that almost squares to itself",
    statement: r`A real $5 \times 5$ matrix $A$ satisfies $A^2 = A + 2I$ and $\operatorname{tr}(A) = 4$. Find $\det A$.`,
    answer: { kind: "number", value: 8 },
    answerTex: r`8`,
    hints: [
      r`What does the equation $A^2 = A + 2I$ force on an eigenvalue of $A$?`,
      r`If $Av = \lambda v$ with $v \ne 0$ then $\lambda^2 = \lambda + 2$, so every eigenvalue is $2$ or $-1$. Let them occur with (algebraic) multiplicities $p$ and $q$.`,
      r`$p + q = 5$ and $2p - q = 4$ give $p = 3$, $q = 2$. The determinant is the product of the eigenvalues.`,
    ],
    solution: [
      r`If $\lambda$ is a (complex) eigenvalue with eigenvector $v \neq 0$, then $0 = (A^2 - A - 2I)v = (\lambda^2 - \lambda - 2)v$, so $(\lambda - 2)(\lambda + 1) = 0$ and $\lambda \in \{2, -1\}$.`,
      r`Let $2$ and $-1$ have algebraic multiplicities $p$ and $q$ as roots of the characteristic polynomial. Then $p + q = 5$.`,
      r`The trace is the sum of the eigenvalues counted with multiplicity: $2p - q = 4$. Solving, $p = 3$ and $q = 2$.`,
      r`The determinant is the product of the eigenvalues with multiplicity: $\det A = 2^3 \cdot (-1)^2 = 8$.`,
      r`(Such a matrix exists, e.g. $\operatorname{diag}(2,2,2,-1,-1)$.)`,
    ],
    alternatives: [],
  },
  {
    id: "lin-09", d: "linear", level: 2,
    concept: "nilpotent matrices",
    title: "Squaring to zero",
    statement: r`Let $A$ be a real $7 \times 7$ matrix with $A^2 = 0$. What is the largest possible rank of $A$?`,
    answer: { kind: "number", value: 3 },
    answerTex: r`3`,
    hints: [
      r`Translate $A^2 = 0$ into a statement relating two subspaces attached to $A$.`,
      r`$A(Ax) = 0$ for every $x$ means the image of $A$ is contained in the kernel of $A$. Compare dimensions.`,
      r`$\operatorname{rank}A \le \dim\ker A = 7 - \operatorname{rank}A$, so $\operatorname{rank}A \le 3$. Now build an example of rank $3$ by sending three basis vectors to three others and killing the rest.`,
    ],
    solution: [
      r`$A^2 = 0$ says $A(Ax) = 0$ for all $x$, i.e. $\operatorname{im}A \subseteq \ker A$.`,
      r`Hence $\operatorname{rank}A = \dim\operatorname{im}A \le \dim\ker A = 7 - \operatorname{rank}A$ by rank–nullity.`,
      r`So $2\operatorname{rank}A \le 7$, and since the rank is an integer, $\operatorname{rank}A \le 3$.`,
      r`Rank $3$ is attained: let $A$ send $e_5 \mapsto e_1$, $e_6 \mapsto e_2$, $e_7 \mapsto e_3$ and $e_1,e_2,e_3,e_4 \mapsto 0$. Then $A^2 = 0$ and $\operatorname{rank}A = 3$. The maximum is $3$.`,
    ],
    alternatives: [
      { title: "Jordan form", text: r`All eigenvalues of $A$ are $0$ and $A^2 = 0$ forces every Jordan block to have size at most $2$. Each block of size $2$ contributes rank $1$ and blocks of size $1$ contribute nothing; at most three blocks of size $2$ fit in dimension $7$.` },
    ],
  },
  {
    id: "lin-10", d: "linear", level: 2,
    concept: "rank-nullity",
    title: "Balanced tables",
    statement: r`Call a real $4 \times 4$ matrix balanced if its four row sums and its four column sums are all equal to one and the same number (this number may differ from matrix to matrix). The balanced matrices form a vector space. Find its dimension.`,
    answer: { kind: "number", value: 10 },
    answerTex: r`10`,
    hints: [
      r`Start with the simpler subspace where the common sum is $0$. How much freedom is there in filling such a table?`,
      r`In a matrix with all row and column sums $0$, the top-left $3\times 3$ block can be chosen freely and then determines everything else. Check that the last entry is consistent.`,
      r`That subspace has dimension $9$. Every balanced matrix with common sum $s$ differs from one of these by $\tfrac{s}{4}J$, where $J$ is the all-ones matrix.`,
    ],
    solution: [
      r`Let $W$ be the space of balanced matrices and $W_0 \subseteq W$ the subspace of those whose common sum is $0$.`,
      r`Claim: $\dim W_0 = 9$. Given any $3\times 3$ block $(m_{ij})_{i,j\le 3}$, the conditions force $m_{i4} = -\sum_{j \le 3} m_{ij}$ and $m_{4j} = -\sum_{i\le 3} m_{ij}$ for $i,j \le 3$, and then $m_{44}$ must make the last row sum zero: $m_{44} = \sum_{i,j\le 3} m_{ij}$.`,
      r`With that same value of $m_{44}$ the last column also sums to zero, since $\sum_{i \le 3} m_{i4} = -\sum_{i,j \le 3} m_{ij}$. So each choice of the $3\times 3$ block extends in exactly one way, the map $W_0 \to \mathbb{R}^{3\times 3}$ is a linear bijection, and $\dim W_0 = 9$.`,
      r`Let $J$ be the all-ones matrix; it is balanced with common sum $4$, so $J \in W \setminus W_0$. If $M \in W$ has common sum $s$, then $M - \tfrac{s}{4}J \in W_0$. Hence $W = W_0 \oplus \operatorname{span}(J)$.`,
      r`Therefore $\dim W = 9 + 1 = 10$.`,
    ],
    alternatives: [
      { title: "As a kernel", text: r`The map $M \mapsto$ (common sum) is a linear functional $W \to \mathbb{R}$, surjective because $J \mapsto 4$, with kernel $W_0$. Rank–nullity gives $\dim W = \dim W_0 + 1$. For $W_0$: it is cut out of $\mathbb{R}^{16}$ by $8$ linear conditions satisfying exactly one relation (the sum of the row sums equals the sum of the column sums), so $\dim W_0 = 16 - 7 = 9$.` },
    ],
  },
  {
    id: "lin-11", d: "linear", level: 2,
    concept: "orthogonal projection",
    title: "The closest straight line to a parabola",
    statement: r`Find the minimum value of $$\int_{-1}^{1} \left(x^2 - a - bx\right)^2\,dx$$ over all real numbers $a$ and $b$.`,
    answer: { kind: "number", value: 8 / 45 },
    answerTex: r`\frac{8}{45}`,
    hints: [
      r`Think of the integral as a squared distance between two objects in a suitable space.`,
      r`With $\langle f,g\rangle = \int_{-1}^{1} fg\,dx$, you are minimising the squared distance from $x^2$ to the plane spanned by $1$ and $x$. Note that $1$ and $x$ are orthogonal for this inner product.`,
      r`The nearest point is $\dfrac{\langle x^2,1\rangle}{\langle 1,1\rangle}\cdot 1 + \dfrac{\langle x^2,x\rangle}{\langle x,x\rangle}\cdot x = \tfrac13$. Compute $\int_{-1}^1 (x^2-\tfrac13)^2\,dx$.`,
    ],
    solution: [
      r`On polynomials define $\langle f,g\rangle = \int_{-1}^{1} f(x)g(x)\,dx$. The integral is $\|x^2 - (a + bx)\|^2$, so we want the squared distance from $x^2$ to $U = \operatorname{span}\{1, x\}$.`,
      r`The minimum is attained at the orthogonal projection of $x^2$ onto $U$. Since $\langle 1, x\rangle = \int_{-1}^{1}x\,dx = 0$, the vectors $1$ and $x$ form an orthogonal basis of $U$.`,
      r`We compute $\langle x^2,1\rangle = \tfrac23$, $\langle 1,1\rangle = 2$, $\langle x^2,x\rangle = 0$. So the projection is $\tfrac{2/3}{2}\cdot 1 + 0\cdot x = \tfrac13$, i.e. $a = \tfrac13$, $b = 0$.`,
      r`By Pythagoras the minimum is $\|x^2\|^2 - \|\tfrac13\|^2 = \tfrac25 - \tfrac19\cdot 2 = \tfrac{18 - 10}{45} = \tfrac{8}{45}$.`,
    ],
    alternatives: [
      { title: "Direct expansion", text: r`Expanding and using that odd powers integrate to zero, the integral equals $\tfrac25 + 2a^2 + \tfrac23 b^2 - \tfrac43 a = \tfrac23 b^2 + 2\left(a - \tfrac13\right)^2 + \tfrac25 - \tfrac29$, which is minimised at $b = 0$, $a = \tfrac13$ with value $\tfrac{8}{45}$.` },
    ],
  },

  // ───────────────────────── Level 3 ─────────────────────────
  {
    id: "lin-12", d: "linear", level: 3,
    concept: "rank-one matrices",
    title: "Ones everywhere except the diagonal",
    statement: r`Evaluate $$\det\begin{pmatrix} 2 & 1 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 & 1 \\ 1 & 1 & 4 & 1 & 1 \\ 1 & 1 & 1 & 5 & 1 \\ 1 & 1 & 1 & 1 & 6 \end{pmatrix}.$$`,
    answer: { kind: "number", value: 394 },
    answerTex: r`394`,
    hints: [
      r`Split the matrix into a sum of two much simpler matrices.`,
      r`It equals $D + J$ where $D = \operatorname{diag}(1,2,3,4,5)$ and $J = \mathbf{1}\mathbf{1}^{T}$ is the all-ones matrix. Factor out $D$.`,
      r`$\det(D + \mathbf{1}\mathbf{1}^{T}) = \det D \cdot \det(I + D^{-1}\mathbf{1}\mathbf{1}^{T})$, and $\det(I + uv^{T}) = 1 + v^{T}u$.`,
    ],
    solution: [
      r`The matrix is $M = D + \mathbf{1}\mathbf{1}^{T}$, where $D = \operatorname{diag}(1,2,3,4,5)$ and $\mathbf{1} = (1,1,1,1,1)^{T}$.`,
      r`Since $D$ is invertible, $M = D\,(I + uv^{T})$ with $u = D^{-1}\mathbf{1} = (1,\tfrac12,\tfrac13,\tfrac14,\tfrac15)^{T}$ and $v = \mathbf{1}$.`,
      r`The matrix $uv^{T}$ has rank $1$: it has eigenvalue $0$ with multiplicity at least $4$, and its remaining eigenvalue is its trace $v^{T}u$. So $I + uv^{T}$ has eigenvalues $1,1,1,1,1+v^{T}u$ and $\det(I + uv^{T}) = 1 + v^{T}u$.`,
      r`Here $v^{T}u = 1 + \tfrac12 + \tfrac13 + \tfrac14 + \tfrac15 = \tfrac{137}{60}$ and $\det D = 120$.`,
      r`Therefore $\det M = 120\left(1 + \tfrac{137}{60}\right) = 120 + 274 = 394$.`,
    ],
    alternatives: [
      { title: "Row operations", text: r`Subtract row $1$ from each other row. Rows $2,\dots,5$ become $(-1,2,0,0,0)$, $(-1,0,3,0,0)$, $(-1,0,0,4,0)$, $(-1,0,0,0,5)$. Now add $\tfrac12,\tfrac13,\tfrac14,\tfrac15$ times columns $2,3,4,5$ to column $1$: the matrix becomes upper triangular with diagonal $2 + \tfrac12+\tfrac13+\tfrac14+\tfrac15,\ 2,\ 3,\ 4,\ 5$, giving $120\cdot\tfrac{197}{60} = 394$.` },
    ],
  },
  {
    id: "lin-13", d: "linear", level: 3,
    concept: "quadratic forms",
    title: "A chain of products",
    statement: r`Real numbers $x, y, z, w$ satisfy $x^2 + y^2 + z^2 + w^2 = 1$. Find the maximum possible value of $$xy + yz + zw.$$`,
    answer: { kind: "number", value: (1 + Math.sqrt(5)) / 4 },
    answerTex: r`\frac{1+\sqrt5}{4}`,
    hints: [
      r`Write the expression as $v^{T}Mv$ for a symmetric matrix $M$ and $v = (x,y,z,w)^{T}$. What governs the largest value of such an expression on the unit sphere?`,
      r`The maximum is the largest eigenvalue of $M = \tfrac12 P$, where $P$ has ones just above and just below the diagonal. By symmetry, look for an eigenvector of $P$ of the form $(1,t,t,1)$.`,
      r`$P(1,t,t,1)^{T} = (t,\,1+t,\,1+t,\,t)^{T}$, so $\lambda = t$ and $\lambda t = 1 + t$, i.e. $\lambda^2 = \lambda + 1$.`,
    ],
    solution: [
      r`With $v = (x,y,z,w)^{T}$ we have $xy + yz + zw = \tfrac12 v^{T}Pv$, where $P = \begin{pmatrix} 0&1&0&0\\1&0&1&0\\0&1&0&1\\0&0&1&0\end{pmatrix}$ is symmetric.`,
      r`For a real symmetric matrix, the maximum of $v^{T}Pv$ over unit vectors $v$ is its largest eigenvalue (diagonalise in an orthonormal eigenbasis). So the answer is $\tfrac12\lambda_{\max}(P)$.`,
      r`The eigenvalue equations are $\lambda x = y$, $\lambda y = x + z$, $\lambda z = y + w$, $\lambda w = z$. Substituting $y = \lambda x$, $z = (\lambda^2-1)x$, $w = (\lambda^3 - 2\lambda)x$ into the last equation gives $\lambda^4 - 3\lambda^2 + 1 = 0$ (and $x \ne 0$ for a non-zero eigenvector).`,
      r`This factors as $(\lambda^2 - \lambda - 1)(\lambda^2 + \lambda - 1) = 0$, with roots $\tfrac{\pm 1 \pm \sqrt5}{2}$. The largest is $\lambda_{\max} = \tfrac{1+\sqrt5}{2}$.`,
      r`Hence the maximum of $xy + yz + zw$ is $\tfrac12\cdot\tfrac{1+\sqrt5}{2} = \tfrac{1+\sqrt5}{4} \approx 0.809$, attained at the normalised eigenvector proportional to $(1,\varphi,\varphi,1)$ with $\varphi = \tfrac{1+\sqrt5}{2}$.`,
    ],
    alternatives: [
      { title: "Weighted AM–GM", text: r`For any $t > 0$: $xy \le \tfrac12\left(t x^2 + \tfrac{y^2}{t}\right)$, $yz \le \tfrac12(y^2 + z^2)$, $zw \le \tfrac12\left(\tfrac{z^2}{t} + t w^2\right)$. Choosing $t$ with $t = \tfrac1t + 1$, i.e. $t = \varphi = \tfrac{1+\sqrt5}{2}$, makes all four coefficients equal to $\tfrac{\varphi}{2}$, so $xy+yz+zw \le \tfrac{\varphi}{2}(x^2+y^2+z^2+w^2) = \tfrac{\varphi}{2}$, with equality for $(x,y,z,w) \propto (1,\varphi,\varphi,1)$.` },
    ],
  },
  {
    id: "lin-14", d: "linear", level: 3,
    concept: "diagonalisation",
    title: "A tenth power plus the identity",
    statement: r`Let $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Find $\det\left(A^{10} + I\right)$.`,
    answer: { kind: "number", value: 125 },
    answerTex: r`125`,
    hints: [
      r`You do not need $A^{10}$ itself; think about what the determinant of a polynomial in $A$ depends on.`,
      r`If $\lambda, \mu$ are the eigenvalues of $A$, then $\det(A^{10}+I) = (\lambda^{10}+1)(\mu^{10}+1) = (\lambda\mu)^{10} + \lambda^{10} + \mu^{10} + 1$.`,
      r`$\lambda\mu = -1$ and $\lambda + \mu = 1$. The sums $s_k = \lambda^k + \mu^k$ satisfy $s_{k+1} = s_k + s_{k-1}$ with $s_0 = 2$, $s_1 = 1$.`,
    ],
    solution: [
      r`The characteristic polynomial of $A$ is $x^2 - x - 1$, with distinct real roots $\lambda, \mu$ satisfying $\lambda + \mu = 1$ and $\lambda\mu = -1$. So $A$ is diagonalisable and $A^{10} + I$ has eigenvalues $\lambda^{10}+1$ and $\mu^{10}+1$.`,
      r`Therefore $\det(A^{10} + I) = (\lambda^{10}+1)(\mu^{10}+1) = (\lambda\mu)^{10} + (\lambda^{10} + \mu^{10}) + 1 = 2 + s_{10}$, where $s_k = \lambda^k + \mu^k = \operatorname{tr}(A^k)$.`,
      r`Since $\lambda^2 = \lambda + 1$ and $\mu^2 = \mu + 1$, we get $s_{k+1} = s_k + s_{k-1}$, with $s_0 = 2$ and $s_1 = 1$.`,
      r`The sequence runs $2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123$, so $s_{10} = 123$.`,
      r`Hence $\det(A^{10} + I) = 2 + 123 = 125$.`,
    ],
    alternatives: [
      { title: "Computing the power", text: r`By induction $A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1}\end{pmatrix}$ with $F_n$ the Fibonacci numbers, so $A^{10} = \begin{pmatrix} 89 & 55 \\ 55 & 34 \end{pmatrix}$ and $\det(A^{10}+I) = 90\cdot 35 - 55^2 = 3150 - 3025 = 125$.` },
    ],
  },
  {
    id: "lin-15", d: "linear", level: 3,
    concept: "determinants by row operations",
    title: "Signs in a square",
    statement: r`Each entry of a $3 \times 3$ matrix is either $1$ or $-1$. What is the largest possible value of its determinant?`,
    answer: { kind: "number", value: 4 },
    answerTex: r`4`,
    hints: [
      r`Find two restrictions on the determinant: one on its size, one on its divisibility.`,
      r`The determinant is a sum of six terms, each $\pm 1$. Separately, what happens to the entries if you add the first row to each of the other two rows?`,
      r`After adding row $1$ to rows $2$ and $3$, those rows have entries in $\{-2,0,2\}$, so the determinant is a multiple of $4$. Combined with $|\det| \le 6$, this leaves $4$ as the best hope; now find an example.`,
    ],
    solution: [
      r`By the permutation expansion, $\det M$ is a sum of $6$ products of three entries, each product equal to $\pm 1$. Hence $|\det M| \le 6$.`,
      r`Adding row $1$ to row $2$ and to row $3$ does not change the determinant. Afterwards every entry of rows $2$ and $3$ is a sum of two numbers from $\{1,-1\}$, hence lies in $\{-2, 0, 2\}$.`,
      r`Factoring $2$ out of each of these two rows shows $\det M = 4\det M'$ for an integer matrix $M'$, so $\det M$ is divisible by $4$.`,
      r`An integer divisible by $4$ with absolute value at most $6$ is $-4$, $0$ or $4$. So $\det M \le 4$.`,
      r`The value $4$ is attained: $\det\begin{pmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{pmatrix} = 1(1 - 1) - 1(-1 - 1) + 1(1 + 1) = 4$. The maximum is $4$.`,
    ],
    alternatives: [
      { title: "Ruling out 6 directly", text: r`For $\det M = 6$ the three even-permutation products would all be $+1$ and the three odd-permutation products all $-1$. But the product of the three even terms and the product of the three odd terms are both equal to the product of all nine entries, giving $1 = -1$, a contradiction. Since $\det M$ is even (it is a sum of six odd numbers) and, by the row argument, divisible by $4$, the maximum is $4$.` },
    ],
  },

  // ───────────────────────── Level 4 ─────────────────────────
  {
    id: "lin-16", d: "linear", level: 4,
    concept: "determinants by row operations",
    title: "A matrix of distances",
    statement: r`Let $A$ be the $6 \times 6$ matrix whose $(i,j)$ entry is $|i - j|$ for $1 \le i, j \le 6$. Find $\det A$.`,
    answer: { kind: "number", value: -80 },
    answerTex: r`-80`,
    hints: [
      r`Neighbouring rows of $A$ are very similar. What does their difference look like?`,
      r`Row $i$ minus row $i+1$ is $(-1,\dots,-1,\,1,\dots,1)$ with exactly $i$ entries equal to $-1$. Replace rows $1,\dots,5$ by these differences, and then take differences once more.`,
      r`Consecutive difference-rows differ by $2e_{i+1}$. You end up with rows $2e_2, 2e_3, 2e_4, 2e_5$, the row $(-1,-1,-1,-1,-1,1)$ and the original last row $(5,4,3,2,1,0)$.`,
    ],
    solution: [
      r`Let $R_1,\dots,R_6$ be the rows of $A$. For $i = 1,\dots,5$ put $r_i = R_i - R_{i+1}$; its $j$-th entry is $|i-j| - |i+1-j|$, which is $-1$ for $j \le i$ and $+1$ for $j \ge i+1$. Replacing $R_i$ by $r_i$ successively for $i = 1,2,\dots,5$ (each time subtracting a row that is still unchanged) preserves the determinant.`,
      r`Next, for $i = 1,\dots,4$ replace $r_i$ by $r_i - r_{i+1}$, again in increasing order of $i$. The rows $r_i$ and $r_{i+1}$ differ only in position $i+1$, where they have $+1$ and $-1$, so $r_i - r_{i+1} = 2e_{i+1}$.`,
      r`So $\det A = \det B$, where the rows of $B$ are $2e_2,\ 2e_3,\ 2e_4,\ 2e_5,\ (-1,-1,-1,-1,-1,1),\ (5,4,3,2,1,0)$.`,
      r`In the permutation expansion of $\det B$, rows $1$ to $4$ must use columns $2,3,4,5$ respectively (contributing $2^4 = 16$), so rows $5$ and $6$ use columns $1$ and $6$. Row $6$ has a $0$ in column $6$, so the only non-zero term takes column $6$ from row $5$ (entry $1$) and column $1$ from row $6$ (entry $5$).`,
      r`The corresponding permutation $1\to2\to3\to4\to5\to6\to1$ is a $6$-cycle, which is odd. Hence $\det A = -\,16\cdot 1\cdot 5 = -80$.`,
    ],
    alternatives: [
      { title: "General formula", text: r`The same two rounds of differencing work for every size $n$ and give $\det\big(|i-j|\big)_{n\times n} = (-1)^{n-1}(n-1)\,2^{n-2}$: the rows become $2e_2,\dots,2e_{n-1}$, $(-1,\dots,-1,1)$ and $(n-1,\dots,1,0)$, the surviving term has value $2^{n-2}(n-1)$, and the permutation is an $n$-cycle of sign $(-1)^{n-1}$. For $n = 6$ this is $-80$.` },
    ],
  },
  {
    id: "lin-17", d: "linear", level: 4,
    concept: "nilpotent matrices",
    title: "When the commutator returns a factor",
    statement: r`Let $A$ and $B$ be complex $n \times n$ matrices such that $$AB - BA = A.$$ Prove that $A^n = 0$.`,
    answer: {
      kind: "proof",
      rubric: [
        { label: "Establishes the identity A^k B − B A^k = k A^k for all k ≥ 1 (e.g. by induction)", keys: ["induct", "a^k", "ka^k", "k a^k", "power"] },
        { label: "Uses a finiteness or trace argument: k is an eigenvalue of X ↦ XB − BX whenever A^k ≠ 0, or tr(A^k) = 0 for all k", keys: ["eigenvalue", "trace", "tr(", "finitely many", "dimension"] },
        { label: "Concludes that some power of A vanishes / all eigenvalues of A are zero", keys: ["nilpotent", "eigenvalues are zero", "eigenvalues are 0", "some power", "vanish", "= 0"] },
        { label: "Passes from nilpotency to A^n = 0 (characteristic polynomial x^n, Cayley–Hamilton, or minimal polynomial of degree at most n)", keys: ["cayley", "characteristic", "minimal polynomial", "a^n"] },
      ],
    },
    hints: [
      r`Try to find out how higher powers of $A$ interact with $B$: compute $A^2B - BA^2$.`,
      r`By induction $A^kB - BA^k = kA^k$ for every $k \ge 1$. Read this as a statement about the linear map $L(X) = XB - BX$ on the space of $n\times n$ matrices.`,
      r`If $A^k \ne 0$ then $A^k$ is an eigenvector of $L$ with eigenvalue $k$. But $L$ acts on a space of dimension $n^2$, so it has only finitely many eigenvalues. Finish with Cayley–Hamilton.`,
    ],
    solution: [
      r`Claim: $A^kB - BA^k = kA^k$ for all $k \ge 1$. The case $k = 1$ is the hypothesis. If it holds for $k$, then $A^{k+1}B = A\,(BA^k + kA^k) = (AB)A^k + kA^{k+1} = (BA + A)A^k + kA^{k+1} = BA^{k+1} + (k+1)A^{k+1}$, which is the case $k+1$.`,
      r`Let $V$ be the space of complex $n\times n$ matrices, of dimension $n^2$, and define the linear map $L : V \to V$ by $L(X) = XB - BX$. The claim says $L(A^k) = k\,A^k$ for every $k \ge 1$.`,
      r`If $A^k \ne 0$ for every $k \ge 1$, then each positive integer $k$ would be an eigenvalue of $L$ (with eigenvector $A^k$). But a linear map on a space of dimension $n^2$ has at most $n^2$ distinct eigenvalues. Hence $A^m = 0$ for some $m \ge 1$.`,
      r`If $\lambda$ is an eigenvalue of $A$ with eigenvector $v \ne 0$, then $0 = A^m v = \lambda^m v$, so $\lambda = 0$. Thus the characteristic polynomial of $A$, a monic polynomial of degree $n$ all of whose roots are $0$, is $x^n$.`,
      r`By the Cayley–Hamilton theorem, $A^n = 0$.`,
    ],
    alternatives: [
      { title: "Via traces", text: r`From $A^kB - BA^k = kA^k$ and $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ we get $k\operatorname{tr}(A^k) = 0$, so $\operatorname{tr}(A^k) = 0$ for all $k \ge 1$. Suppose $A$ had distinct non-zero eigenvalues $\lambda_1,\dots,\lambda_s$ with multiplicities $m_1,\dots,m_s \ge 1$ and $s \ge 1$. Then $\sum_i m_i\lambda_i^k = 0$ for $k = 1,\dots,s$, a linear system in $(m_1,\dots,m_s)$ whose matrix $(\lambda_i^k)$ has determinant $\lambda_1\cdots\lambda_s\prod_{i<j}(\lambda_j - \lambda_i) \ne 0$; this forces all $m_i = 0$, a contradiction. So every eigenvalue is $0$, the characteristic polynomial is $x^n$, and $A^n = 0$ by Cayley–Hamilton.` },
    ],
  },
  {
    id: "lin-18", d: "linear", level: 4,
    concept: "minimal polynomial",
    title: "How long before an integer matrix returns?",
    statement: r`Let $A$ be a $4 \times 4$ matrix with integer entries such that $A^k = I$ for some positive integer $k$, and let $m$ be the smallest such $k$. What is the largest possible value of $m$?`,
    answer: { kind: "number", value: 12 },
    answerTex: r`12`,
    hints: [
      r`The eigenvalues of $A$ are roots of unity, and they are also roots of a monic integer polynomial of degree $4$. Which roots of unity can occur?`,
      r`A primitive $d$-th root of unity has minimal polynomial over $\mathbb{Q}$ of degree $\varphi(d)$, and all its conjugates must be eigenvalues too. So the distinct orders $d$ that occur satisfy $\sum \varphi(d) \le 4$. Also, $A$ is diagonalisable, so $m$ is the least common multiple of those $d$.`,
      r`$\varphi(d) \le 4$ only for $d \in \{1,2,3,4,6\}$ ($\varphi \le 2$) and $d \in \{5,8,10,12\}$ ($\varphi = 4$). Combining orders $3$ and $4$ in two $2\times 2$ blocks gives $12$; check that nothing beats it.`,
    ],
    solution: [
      r`Since $A^m = I$, the minimal polynomial of $A$ divides $x^m - 1$, which has distinct complex roots. So $A$ is diagonalisable over $\mathbb{C}$ and its eigenvalues are roots of unity; if their orders are $d_1,\dots,d_s$ (distinct values), then $A^k = I$ exactly when every $d_i$ divides $k$, so $m = \operatorname{lcm}(d_1,\dots,d_s)$.`,
      r`The characteristic polynomial $\chi$ of $A$ is monic of degree $4$ with integer coefficients. If a primitive $d$-th root of unity is a root of $\chi$, then its minimal polynomial over $\mathbb{Q}$, the cyclotomic polynomial $\Phi_d$ of degree $\varphi(d)$, divides $\chi$. Distinct cyclotomic polynomials are coprime, so $\prod_i \Phi_{d_i}$ divides $\chi$ and $\sum_i \varphi(d_i) \le 4$.`,
      r`The integers with $\varphi(d) \le 4$ are: $\varphi(d) = 1$ for $d = 1,2$; $\varphi(d) = 2$ for $d = 3,4,6$; $\varphi(d) = 4$ for $d = 5,8,10,12$ (and $\varphi(d) = 3$ never happens).`,
      r`If some $d_i \in \{5,8,10,12\}$, the degree bound leaves no room for any other order, so $m = d_i \le 12$. Otherwise every $d_i$ lies in $\{1,2,3,4,6\}$, all of which divide $12$, so $m$ divides $12$. In all cases $m \le 12$.`,
      r`The value $12$ is attained by the block matrix $A = \begin{pmatrix} 0 & -1 & 0 & 0 \\ 1 & -1 & 0 & 0 \\ 0 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$: the first block satisfies $x^2 + x + 1 = 0$ and has order $3$, the second satisfies $x^2 + 1 = 0$ and has order $4$, so $A$ has order $\operatorname{lcm}(3,4) = 12$. The answer is $12$.`,
    ],
    alternatives: [
      { title: "A single block", text: r`The bound is the same, but $12$ can also be realised by the companion matrix of $\Phi_{12}(x) = x^4 - x^2 + 1$, whose eigenvalues are the four primitive $12$-th roots of unity.` },
    ],
  },
];
