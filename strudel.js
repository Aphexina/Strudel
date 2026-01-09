setcpm(138/4)

stack(
  s("bd*4").gain(0.8),
  note("a2*8").sound("sawtooth").lpf(600).gain(0.5),
  s("hh*16").gain(0.3),
  s("~ cp ~ cp").gain(0.5),
  note("a4 c5 d5 e5 g5 e5 d5 c5".slow(2))
    .sound("sawtooth")
    .lpf(3000)
    .room(0.8)
    .delay(0.5)
    .gain(0.5)
    .release(0.4)
)
// Part 2
stack(
  s("bd*4").gain(0.8),
  note("a2*8").sound("sawtooth").lpf(650).gain(0.5),
  s("hh*16").gain(0.3),
  s("~ cp ~ cp").gain(0.5),
    note("a4 c5 e5 a5".fast(4))
    .sound("square")
    .lpf(3000)
    .room(0.8)
    .delay(0.5)
    .gain(0.4)
    .release(0.1)
)
//part 3 
stack(
  s("bd*4").gain(0.8),
  note("d2*8").sound("sawtooth").lpf(600).gain(0.5),
  s("hh*16").gain(0.3),
  note("<d4 f4 a4>")
    .sound("sawtooth")
    .lpf(2000)
    .gain("0.5 0.3 0.5 0.3 0.5 0.3 0.5 0.3")  // On/off pattern
    .release(0.15)
    .room(0.6),
   note("d5 ~ f5 ~ a5 ~ f5 ~").sound("square")
    .lpf(3000)
    .delay(0.6)
    .gain(0.4)
)
// 
stack(
  s("bd*4").gain(0.8),
  note("a1*4").sound("sine")
    .gain(0.7)
    .release(0.2),
  note("a2*8").sound("sawtooth")
    .lpf(700)
    .gain(0.5)
    .release(0.1),
  note("a3*8").sound("square")
    .lpf(1200)
    .hpf(400)
    .gain(0.3)
    .release(0.08),
  s("hh*16").gain(0.3),
  s("~ cp ~ cp").gain(0.5)
)
// Aciddddddddddd baeeee
stack(
  s("bd*4").gain(0.8),
  note("a2 a2 c3 d3 c3 a2 g2 a2".fast(2))
    .sound("square")
    .lpf(sine.range(300, 1200).slow(4))  
    .resonance(15)  
    .gain(0.55),
  
  s("hh*16").gain(0.3),
  s("~ cp ~ cp").gain(0.4),
  note("a4 c5 e5 c5").sound("sawtooth")
    .lpf(2500)
    .room(0.1)
    .gain(0.1)
)
stack(
  s("bd*4").gain(0.8),                          
  note("a2*8").sound("sawtooth").lpf(700).gain(0.5),  
  s("hh*16").gain(0.3)                          
)


