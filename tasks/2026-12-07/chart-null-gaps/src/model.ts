export function chartValues(values:Array<number|null>):Array<number|null>{
 // Intentional bug: missing observations are converted to zero and distort the graph.
 return values.map(value=>value??0);
}export function averageDefined(values:Array<number|null>):number{const plotted=chartValues(values);return plotted.reduce((sum,value)=>sum+(value??0),0)/plotted.length}