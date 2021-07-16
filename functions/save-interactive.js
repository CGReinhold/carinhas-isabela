const { GoogleSpreadsheet } = require('google-spreadsheet')
const { google_json, sheet_id_interactive } = process.env
	
const handler = async (event) => {
  try {
    const doc = new GoogleSpreadsheet(sheet_id_interactive)
    await doc.useServiceAccountAuth(JSON.parse(google_json))
    await doc.loadInfo()
    const sheet = doc.sheetsByIndex[0]

    console.log('1', JSON.parse(event.body))
    console.log('2', JSON.stringify(event.body).index)
    const index = Number(JSON.stringify(event.body.index));
      
    const obj = {
      identify: event.body['index'],
      data: JSON.stringify(event.body),
    };

    const rows = await sheet.getRows()
    rows[index].identify = event.body.id;
    rows[index].data = JSON.stringify(event.body);
      
    await rows[index].save();
		
    return {
      statusCode: 200,
      body: JSON.stringify({ message: `Success!`, data: obj })
    }
  } catch (error) {
    return { statusCode: 500, body: error.toString() }
  }
}

module.exports = { handler }
