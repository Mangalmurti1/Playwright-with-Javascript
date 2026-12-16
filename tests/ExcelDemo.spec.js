const Demo=require('exceljs');
const{test,expect}=require('@playwright/test');
const { has } = require('traverse');

async function ReadFile(text,replace)
{
   const workbook= new Demo.Workbook();
   await workbook.xlsx.readFile("C:/Users/mahesh.rokade/Downloads/download.xlsx");
   const worksheet= workbook.getWorksheet('Sheet1');
    worksheet.eachRow(async (row,rowNumber)=>
    { 
        row.eachCell((cell,colNumer)=>
        {
           if(cell.value===text)
           {
            console.log(rowNumber+","+colNumer);
            cell.value=replace;
           }    
                   
        });
      
    });
     
await workbook.xlsx.writeFile("C:/Users/mahesh.rokade/Downloads/download.xlsx");
}
//ReadFile("Sudarshan","Bhimashankar");
test('ExcelDemo with Playwright',async({page})=>
{
  let search='Green',replace='Saffron';
  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
  const waitPromise= page.waitForEvent('download');
  await page.getByRole('Button',{name:'Download'}).click();
  await waitPromise;//.saveAs("C:/Users/mahesh.rokade/Downloads/download.xlsx");
  await ReadFile(search,replace);
  await page.locator("#fileinput").setInputFiles("C:/Users/mahesh.rokade/Downloads/download.xlsx");
  await page.screenshot({path:'Updated.png'});
  const searchLocator=await page.getByText('search');
  const foundRow=await page.getByRole('row').filter({has:searchLocator});
  await expect(foundRow.locator("#cell-3-undefined")).toContainText(replace);

});