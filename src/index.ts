/**
 * 
 * @param {string[]} properties 
 * @returns 
 */
export default function select(properties: Array<string> | string = '*'){

    let _value: any[] = []
    
    /**
     * 
     * @param {any[]} queryable 
     */
    function from(queryable: any[]){
        if(properties !== '*' && properties instanceof Array){
            _value = queryable.map(q => {
                let obj: { [key : string] : any } = {}
                properties.forEach((key) => {
                    obj[key] = q[key]
                })
                return obj
            })
        }
        else{
            _value = queryable.map(q => {
                return {
                    ...q
                }
            });
        }


        return select;
    }

    function where(predicate : (value: any, index: number, array: any[]) => boolean){
       _value = _value.filter(predicate)

        return select;
    }

    function joinQuery(key : string, queryable: any[], identifier: string){
        _value = _value.map(q => {
            var to_join = queryable.filter(_q => _q[key] === q[key]).map(_q => { 
                return {
                    ..._q
                }
            });

            return {
                ...q,
                [identifier] : to_join
            }
        })

        return select;
    }

    function value(){
        return _value
    }

    return {
        from,
        where,
        joinQuery,
        value
    }
}