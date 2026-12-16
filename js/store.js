// Browser-only state shared between pages (demo until a backend exists). Never store card details here.
window.PickupStore={k:'pickup.v1',
get:function(){try{return JSON.parse(localStorage.getItem(this.k))||{}}catch(e){return{}}},
set:function(p){var s=Object.assign(this.get(),p);try{localStorage.setItem(this.k,JSON.stringify(s))}catch(e){}return s},
clear:function(){try{localStorage.removeItem(this.k)}catch(e){}}};
