import {classes,clamp} from './world.js';

export const zones={guns:'Gunnery',shield:'Shield generator',drive:'Propulsion',command:'Command'};

// Keep the full precision of the destination. Only the clock and links
// round it to a tenth. A reactor opens its well 0.6s after the ship falls.
export function battleMarkers(w){
  const marks=[],cores=new Set();
  for(const field of w.wells){
    if(field.t>=w.end)continue;
    const u=field.source;
    if(!field.weapon)cores.add(u);
    marks.push({kind:'well',time:field.t-1,below:!field.weapon,
      label:field.weapon?'Gravity torpedo':'Core collapse · '+classes[u.rank]+' lost'});
  }
  for(const u of w.ships){
    if(u.rank>=3&&u.die<w.end&&!cores.has(u))
      marks.push({kind:'loss',time:u.die-1,below:true,label:classes[u.rank]+' lost · '+u.f.name});
  }
  for(const h of w.highlights){
    if(h.hit)marks.push({kind:'hit',time:h.end-1,hit:h,label:zones[h.system]+' · '+h.target.f.name});
  }
  return marks.sort((a,b)=>a.time-b.time);
}

// Put losses below the rail and attacks above. Centre a crowded group on
// its original times, keeping the stem of each button on its actual time.
export function placeMarkers(marks,end,width){
  const places=marks.map(m=>({at:4+(width-8)*m.time/end}));
  for(const below of [false,true]){
    const row=places.filter((_,i)=>!!marks[i].below===below);
    const size=Math.min(24,Math.floor(width/row.length));
    const groups=[];
    for(const place of row){
      let sum=place.at,count=1;
      while(groups.length){
        const prev=groups.at(-1);
        if(prev.sum/prev.count+size*(prev.count+count)/2<=sum/count)break;
        groups.pop();sum+=prev.sum;count+=prev.count;
      }
      groups.push({sum,count});
    }
    let i=0;
    for(const {sum,count} of groups){
      const start=clamp(sum/count-size*count/2,i*size,width-(row.length-i)*size);
      for(let j=0;j<count;j++)Object.assign(row[i++],{left:start+j*size,size});
    }
  }
  return places;
}
