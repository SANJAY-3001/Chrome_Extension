let myLeads = [];


const inputEl = document.getElementById("input-el");
const saveBtn = document.getElementById("save-btn");
const saveTab = document.getElementById("save-tab");
const deleteBtn = document.getElementById("delete-btn");
const ulEl = document.getElementById("ul-el");


const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if(leadsFromLocalStorage)
{
    myLeads = leadsFromLocalStorage;
    render(myLeads);
}

saveBtn.addEventListener("click" , function()
{
    const lead = inputEl.value;
    inputEl.value = "";

    myLeads.push(lead);

    localStorage.setItem("myLeads" , JSON.stringify(myLeads));
    render(myLeads);
});

deleteBtn.addEventListener("dblclick" , function()
{
    localStorage.clear();
    myLeads = [];
    render(myLeads);
});

saveTab.addEventListener("click" , function()
{
    chrome.tabs.query({active : true , currentWindow : true} , function(tabs)
    {
        const lead = tabs[0].url;

        myLeads.push(lead);

        localStorage.setItem("myLeads" , JSON.stringify(myLeads));

        render(myLeads);
    })
});



function render(leads)
{
    let listOfLeads = "";

    for(let i=0;i<leads.length;i++)
    {
        listOfLeads += `<li> <a href = '${leads[i]}' target = '_blank'> ${leads[i]} </a> </li>`;
    }

    ulEl.innerHTML = listOfLeads;
}