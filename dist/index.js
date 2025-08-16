"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = select;
/**
 *
 * @param {string[]} properties
 * @returns
 */
function select(properties = '*') {
    let _value = [];
    /**
     *
     * @param {any[]} queryable
     */
    function from(queryable) {
        if (properties !== '*' && properties instanceof Array) {
            _value = queryable.map(q => {
                let obj = {};
                properties.forEach((key) => {
                    obj[key] = q[key];
                });
                return obj;
            });
        }
        else {
            _value = queryable.map(q => {
                return {
                    ...q
                };
            });
        }
        return select;
    }
    function where(predicate) {
        _value = _value.filter(predicate);
        return select;
    }
    function joinQuery(key, queryable, identifier) {
        _value = _value.map(q => {
            var to_join = queryable.filter(_q => _q[key] === q[key]).map(_q => {
                return {
                    ..._q
                };
            });
            return {
                ...q,
                [identifier]: to_join
            };
        });
        return select;
    }
    function value() {
        return _value;
    }
    return {
        from,
        where,
        joinQuery,
        value
    };
}
//# sourceMappingURL=index.js.map