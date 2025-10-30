const s =`
10
10
10
10

11
11
00
00

10
10
11
00

01
01
11
00

10
11
10
00

10
11
01
00

01
11
10
00
`;

const ss = s.split("\n");
let n = 0;
let state = 0;
const res = [];
for (let i = 0; i < ss.length; i++) {
  const s = ss[i];
  if (state == 0) {
    if (s.length > 0) {
      n = s;
      state = 1;
    }
  } else if (state == 1) {
    if (s.length == 0) {
      const m = parseInt(n, 2);
      console.log(n, m);
      res.push(m);
      n = "";
    } else {
      n += s;
    }
  }
}
console.log(res);
