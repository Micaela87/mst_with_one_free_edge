/*
  Min Spanning Tree with One Free Edge
  Given an undirected weighted graph with n nodes (0 to n-1) and m edges, find the minimum spanning tree weight when you may set at most one edge's weight to zero.
  I implemented a custom Lazy Prim's Algorithm.
  Logic: The algorithm builds the MST by storing visited nodes in a taken array and repeatedly scanning their neighbors to find the global minimum edge using a findMin helper.
  Test 14 and 15 do not pass due to timeout exceeded
*/

function calculateMinimumSpanningTreeWeightWithFreeEdge(n, m, edges) {
    // Write your code here
    const table = new Array(n).fill(Infinity);
    const adj = new Map();
    for (const [u, v, w] of edges) {
        
        if (u === v) continue;

        const addDirectionalEdge = (from, to, weight) => {
            if (!adj.has(from)) {
                adj.set(from, []);
            }
            adj.get(from).push({ v: to, w: weight });
        };

        addDirectionalEdge(u, v, w);
        addDirectionalEdge(v, u, w);
    }
    
    const findMin = (u) => {
        const weights = adj.get(u) || [];
        if (!weights.length) {
            dead[u] = true;
        }
        let min = Infinity;
        let v = -1;
        for (let i = 0; i < weights.length; i++) {
            
            const w = weights[i].w;
            const vx = weights[i].v;
            
            if (visited[vx]) {
                const index = adj.get(vx).findIndex(el => el.v === u && el.w === w);
                adj.get(vx).splice(index, 1);
                weights.splice(i, 1);
                i = (i - 1); 
                continue;
            }
            
            if (w < min) {
                v = vx;
                min = w;
            }
        }
        
        return [u, v, min];
    }
    
    const visited = new Array(n).fill(false);
    const taken = [0];
    visited[0] = true;
    const [u, v, w] = findMin(0);
    table[0] = 0;
    table[v] = w;
    const archs = [[u, v]];
    visited[v] = true;
    taken.push(v);
    let sum = table[0] + table[v];
    let max = Math.max(table[0], table[v]);
    const dead = new Array(n).fill(false);
    
    while (archs.length < n - 1) {
        
        let min = Infinity;
        let u = -1;
        let v = -1;
        
        for (let i = 0; i < taken.length; i++) {
            if (dead[taken[i]]) {
                taken.splice(i, 1);
                i = (i - 1);
                continue;
            }
            const [u1, v1, w] = findMin(taken[i]);
            if (w < min) {
                u = u1;
                v = v1;
                min = w;
            }
            
        }
    
        if (v === -1) break;
        
        if (min > max) {
            max = min;
        }

        visited[v] = true;
        taken.push(v);
        const arch = [u, v];
        const index = archs.findIndex(el => el.includes(arch.at(0)) && el.includes(arch.at(1)));
        if (index === -1) {
            archs.push(arch);
            table[v] = min;
            sum += table[v];
        }
        
    }

    return sum - max;
}
