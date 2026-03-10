import yfModule from 'yahoo-finance2';

async function check() {
    console.log("yfModule default:", typeof yfModule.default);
    console.log("yfModule default properties:", Object.keys(yfModule.default || {}));
    
    // Sometimes it's double default
    console.log("yfModule:", Object.keys(yfModule));
}
check();
