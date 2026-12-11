n=(f=require('fs')).readdirSync('/input')[0]
f.writeFileSync('/output/'+n.replace('in','out'),(f.readFileSync('/input/'+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))
