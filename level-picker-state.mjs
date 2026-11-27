// Selection-state excerpt from the Bridgeworks level-picker prototype.
const catalog=[
  {id:1,title:'First Span',discipline:'Site setup',brief:'Position the first bridge section at its marked berth. Keep the load clear of the worksite.',target:'06:00',medals:3,pos:'18% 60%'},
  {id:2,title:'Supply Line',discipline:'Logistics',brief:'Deliver the support load along the marked route. A clean arrival matters more than top speed.',target:'05:00',medals:2,pos:'85% 82%'},
  {id:3,title:'Pier Logistics',discipline:'Heavy lift',brief:'Collect the concrete supports and align the load before moving into the handover zone.',target:'05:00',medals:3,pos:'55% 38%'},
  {id:4,title:'Standing Tall',discipline:'Precision',brief:'Seat the supports at the marked foundations. Make small crane corrections near the landing point.',target:'06:00',medals:0,pos:'68% 28%'},
  {id:5,title:'Deck Delivery',discipline:'Logistics',brief:'Collect the deck girders and bring the load through the designated handover points.',target:'05:00',medals:0,pos:'95% 40%'},
  {id:6,title:'Deck Alignment',discipline:'Precision',brief:'Place the deck sections in the marked span. Protect your safety rating during the final approach.',target:'06:00',medals:0,pos:'44% 70%'},
  {id:7,title:'Long Reach',discipline:'Heavy lift',brief:'Reposition the remaining structural load. Establish a clear lift before crossing the worksite.',target:'05:30',medals:0,pos:'64% 18%'},
  {id:8,title:'Closing the Gap',discipline:'Precision',brief:'Complete the remaining placement work. Controlled corrections earn a better site inspection.',target:'05:30',medals:0,pos:'76% 58%'},
  {id:9,title:'Surface Pass',discipline:'Finishing',brief:'Complete the marked roller pass. Maintain a steady route and avoid horizontal impacts.',target:'04:00',medals:0,pos:'24% 95%'},
  {id:10,title:'Final Handover',discipline:'Inspection',brief:'Finish the final worksite pass and hand over the bridge with your best safety and efficiency record.',target:'04:00',medals:0,pos:'51% 61%'}
 ];
function metadata(contract){return contract.id>4?'Locked · complete '+catalog[contract.id-2].title:contract.medals?'Completed · '+contract.medals+' medals':'Available · target '+contract.target;}

export { catalog, metadata };
