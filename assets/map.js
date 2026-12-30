/* Community pin map, shared by index.html and communities.html.
   Clicking a pin scrolls to the guide if it's on this page,
   otherwise it opens the guide on communities.html. */
(function(){
  var el=document.getElementById('cmap');
  if(!el)return;
  if(!window.L){el.style.display='none';return;}
  var SPOTS=[
    {id:'overland-park',n:'Overland Park',c:[38.927,-94.669],d:'left'},
    {id:'olathe',n:'Olathe',c:[38.881,-94.819],d:'left'},
    {id:'lenexa',n:'Lenexa',c:[38.967,-94.774],d:'left'},
    {id:'leawood',n:'Leawood',c:[38.909,-94.617],d:'bottom'},
    {id:'shawnee',n:'Shawnee',c:[39.02,-94.72],d:'top'},
    {id:'prairie-village',n:'Prairie Village',c:[38.992,-94.634],d:'bottom'},
    {id:'gardner',n:'Gardner',c:[38.811,-94.927],d:'left'},
    {id:'spring-hill',n:'Spring Hill',c:[38.743,-94.824],d:'right'},
    {id:'hillsdale',n:'Hillsdale',c:[38.66,-94.86],d:'left'},
    {id:'louisburg',n:'Louisburg',c:[38.619,-94.681],d:'right'},
    {id:'basehor',n:'Basehor',c:[39.142,-94.939],d:'top'},
    {id:'bonner-springs',n:'Bonner Springs',c:[39.06,-94.884],d:'left'},
    {id:'piper',n:'Piper',c:[39.145,-94.855],d:'right'},
    {id:'leavenworth',n:'Leavenworth',c:[39.311,-94.922],d:'top'},
    {id:'lansing',n:'Lansing',c:[39.249,-94.90],d:'right'},
    {id:'de-soto',n:'De Soto',c:[38.979,-95.016],d:'top'},
    {id:'eudora',n:'Eudora',c:[38.944,-95.099],d:'bottom'},
    {id:'tonganoxie',n:'Tonganoxie',c:[39.110,-95.088],d:'top'},
    {id:'lawrence',n:'Lawrence',c:[38.972,-95.235],d:'bottom'}
  ];
  var OFF={top:[0,-8],bottom:[0,8],left:[-9,0],right:[9,0]};
  var map=L.map('cmap',{scrollWheelZoom:false,zoomSnap:.25});
  map.attributionControl.setPrefix(false);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:16,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  var pts=[];
  SPOTS.forEach(function(s){
    pts.push(s.c);
    L.circleMarker(s.c,{radius:6,color:'#fff',weight:1.5,fillColor:'#647580',fillOpacity:1})
      .addTo(map)
      .bindTooltip(s.n,{permanent:true,direction:s.d,className:'lf-label',offset:OFF[s.d],interactive:true})
      .on('click',function(){
        var g=document.getElementById(s.id);
        if(g)g.scrollIntoView({behavior:'smooth'});
        else window.location.href='communities.html#'+s.id;
      });
  });
  map.fitBounds(pts,{padding:[34,34]});
  map.on('focus',function(){map.scrollWheelZoom.enable();});
  map.on('blur',function(){map.scrollWheelZoom.disable();});
})();
