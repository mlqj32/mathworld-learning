const { repairThinSpaceBreak } = require('./repair-thinspace-damage.js');

const tests = [
  '$\\int_a^b u$\\,$dv=$[uv]_$a^b-\\int_a^b v$\\,du。',
  '$\\int_0^1 x e^x dx=$[$x e^x$]_$0^1-\\int_0^1 e^x dx=e-1-(e-1)=0$？',
  '[-$e^{-x}$]_$0^{+\\infty}=1',
  '$\\int u$\\,$dv=uv-\\int v$\\,du',
];

for (const t of tests) {
  console.log('IN :', t);
  console.log('OUT:', repairThinSpaceBreak(t));
  console.log('');
}
