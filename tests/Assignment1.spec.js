const{test,expect}=require('@playwright/test')

test('Ass1-Event',async({browser,page})=>
{
  //Step 1:
  await page.goto("https://eventhub.rahulshettyacademy.com");   
  await page.getByPlaceholder("you@email.com").fill("onkar123@gmail.com");
  await page.getByLabel("Password").fill("Test@12345Mahesh");
  await page.getByRole("Button",{name:"Sign In"}).click();
  await expect(page.getByText("Browse Events →")).toBeVisible();

  //Step 2:
  await page.getByRole("Button",{name:'Admin'}).click();
  await page.getByRole("Link",{name:'Manage Events'}).first().click();
  const eventTitle = `Assignment1 ${Date.now()}`;
  await page.getByLabel("Title").fill(eventTitle);
  const EventNameAfterItsCreation= await page.getByLabel("Title").inputValue();
  console.log("Created event name is= "+EventNameAfterItsCreation); 
  await page.getByPlaceholder("Describe the event…").fill("This is the sample event created for testing purpose...");
  await page.locator("#category").selectOption("Workshop");
  await page.getByLabel("City").fill("Sangli");
  await page.getByLabel("Venue").fill("MangalMurti Hall, near bus stand");
  await page.locator("input[id*='event-date']").fill("2026-12-01T15:00");
  await page.getByLabel("Price ($)").fill("500");
  await page.getByLabel("Total Seats").fill("25");
  await page.getByRole("Button",{name:"+ Add Event"}).click();
  expect(page.getByText("Event created")).toBeVisible();

  //Step 3: 
  await page.locator(".divide-y tr").last().waitFor(); 
  const seatsBeforeBooking=await page.locator(".divide-y tr").filter({hasText:EventNameAfterItsCreation}).locator(".font-semibold").last().textContent();
  console.log("Available seats before booking are = "+seatsBeforeBooking);

  //Step 4:
  const EventClick= await page.locator("#nav-events");
   await EventClick .click();
  const EventCard=page.locator("#event-card");
  await EventCard.last().waitFor();
  const searchBar= page.getByPlaceholder("Search events, venues…");
  await searchBar.fill(EventNameAfterItsCreation);
  await page.locator("#book-now-btn").click();
  expect(await page.locator("div nav")).toBeVisible(EventNameAfterItsCreation);

  //Step 5:
  await page.getByPlaceholder("Your full name").fill("R.K.Rokade");
  await page.getByPlaceholder("you@email.com").fill("abc@gmail.com");
  await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
  await page.getByRole("Button",{name:'Confirm Booking'}).click();

  await EventClick .click();
  await searchBar.fill(EventNameAfterItsCreation);
  const seatsAfterBooking=await page.locator(".text-emerald-600").textContent();
  console.log("Available seats after booking are = "+seatsAfterBooking);
}
);