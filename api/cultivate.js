// Auto-Cultivate: QI bertambah otomatis tiap epoch sejak mint, tanpa klik.
// Epoch = 1 hari. QI/hari menurut rarity. Level dari total QI.
const RATE={"Fanmai":10,"Lingmai":25,"Shenmai":60,"Tianmai":150};
const STAGES=[{level:1,name:"Cub",qi:0},{level:10,name:"Young",qi:900},
{level:30,name:"Adult",qi:4500},{level:50,name:"Grand",qi:13500},{level:100,name:"Heavenly",qi:36000}];
export default function handler(req,res){
 res.setHeader("Access-Control-Allow-Origin","*");
 const {rarity="Fanmai",minted}=req.query||{};
 const start=minted?Date.parse(minted):Date.now();
 const days=Math.max(0,Math.floor((Date.now()-start)/86400000));
 const rate=RATE[rarity]||10, qi=days*rate;
 let stage=STAGES[0],next=null;
 for(const s of STAGES){if(qi>=s.qi)stage=s;else{next=s;break;}}
 const level=stage.level+(next?Math.floor((next.level-stage.level)*(qi-stage.qi)/(next.qi-stage.qi)):0);
 res.status(200).json({rarity,qi_per_day:rate,days_cultivating:days,qi,level,
  stage:stage.name,next_stage:next?next.name:null,qi_to_next:next?next.qi-qi:null});
}
