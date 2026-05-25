console.log('This site was generated with <3 by Hugo.');

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

  // If it's the case that we're dealing with a window,
  // we only want to be able to drag via the windowTitleBar
  if (elmnt.classList.contains("window")) {
    elmnt.querySelector(".windowTitleBar").onmousedown = dragMouseDown;
  } else {
    elmnt.onmousedown = dragMouseDown;
  }
  
  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();

    // We only want to drag on a left-mouse click:
    if ("buttons" in e && e.buttons !== 1) {
      return;
    }
    
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a fucntion whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;

    // Set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }
}

function closeDragElement() {
  document.onmouseup = null;
  document.onmousemove = null;
}

function createWindow(icon, title) {
  
}

function createWindowTrayElement(icon, title, refWindowId) {
  let node = document.createElement("div");

  // Add the application icon
  let appIcon = document.createElement("img");
  appIcon.src = icon;
  node.appendChild(appIcon);
  
  // Add the application text
  let text = document.createElement("p");
  node.classList.add("applicationTrayWindow");
  text.innerHTML = title
  node.appendChild(text);
  
  node.setAttribute('refWindowId', refWindowId + "-reference");
  
  return node;
}

window.addEventListener("load", function() {
  // If we don't want the clock to be blank for a second,
  // we have to update it on page load here.
  updateClock();
  
  Array
    .from(document.getElementsByClassName("window"))
    .forEach((e) => dragElement(e));

  const targetNode = document.getElementById("windows");

  const config = { attributes: true, childList: true, subtree: true };

  const callback = (mutationList, observer) => {
    for (const mutation of mutationList) {
      // This means that a node was added or removed,
      if (mutation.type === "childList") {
        let taskbarWindowTray = document.getElementById("applications");

        console.log(mutation);
        
        for (const addedNode of mutation.addedNodes) {
          console.log(addedNode);
          
          dragElement(addedNode);
          
          var windowTitle = addedNode.getElementsByTagName('p')[0].innerText;
          var windowIcon = addedNode.getElementsByTagName('img')[0].src;
          
          taskbarWindowTray.appendChild(
            createWindowTrayElement(windowIcon, windowTitle, addedNode)
          )
        }

        for (const deletedNode of mutation.removedNodes) {
        }
      }
    }
  }

  const observer = new MutationObserver(callback);

  observer.observe(targetNode, config);
})

// Update the system clock
// This is so stupid. I hate JavaScript
function updateClock() {
  let clockDiv = document.getElementById("clock");
  let date = new Date();

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let isPM = hours >= 12;

  hours = hours % 12 || 12;
  minutes = minutes < 10 ? "0" + minutes : minutes
  
  clockDiv.innerText = `${hours}:${minutes} ${isPM ? "PM" : "AM"}`;
}

setInterval(updateClock, 1000)
