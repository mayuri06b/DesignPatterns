class XMLdata {
    constructor(data) {
        this.data = data;
    }
    getXMLData() {
        return this.data;
    }
}

class AnalyticsTool {
    loadData(data) {
        console.log(`Data in Json Format ${data}`);
    }
}

class Adapter {
    constructor(AnalyticsTool) {
        this.AnalyticsTool = AnalyticsTool;
    }
    loadData(XMLdata) {
        console.log(`Converted data to json in Adapter:${XMLdata.getXMLData()}`);
        this.AnalyticsTool.loadData(XMLdata.getXMLData());
    }
}

const XML = new XMLdata('XML');
const tool = new AnalyticsTool();
const adapter = new Adapter(tool);
adapter.loadData(XML);