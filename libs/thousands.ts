type TLocales = "en-US" | "id-ID"


//eslint-disable-next-line no-unused-vars
interface Number{
    thousands(locals?: TLocales): string;
}

Number.prototype.thousands = function(locals: TLocales) : string {
    return new Intl.NumberFormat(locals || "id-ID").format(Number(this));
};