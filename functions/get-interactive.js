const { GoogleSpreadsheet } = require('google-spreadsheet')
const { google_json, sheet_id_interactive } = process.env
	
const handler = async (event) => {
  try {
    const doc = new GoogleSpreadsheet(sheet_id_interactive)
    await doc.useServiceAccountAuth(JSON.parse(google_json))
    await doc.loadInfo()
    const sheet = doc.sheetsByIndex[0]
      
    const index = Number(JSON.parse(event.body).index);

    const rows = await sheet.getRows();
		
    return {
      statusCode: 200,
      body: JSON.stringify({ message: `Success!`, data: rows[index].data })
    }
  } catch (error) {
    return { statusCode: 500, body: error.toString() }
  }
}

module.exports = { handler }
