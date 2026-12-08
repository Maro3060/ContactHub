var modal = document.getElementById("contactModal");
var contactModal = bootstrap.Modal.getOrCreateInstance(modal);
var avatar = document.getElementById("avatarInput");
var avatarPreview = document.getElementById("avatarPreview");
var fullName = document.getElementById("contactName");
var phoneNumber = document.getElementById("contactPhone");
var email = document.getElementById("contactEmail");
var address = document.getElementById("contactAddress");
var group = document.getElementById("contactGroup");
var notes = document.getElementById("contactNotes");
var favourite = document.getElementById("contactFavorite");
var emergency = document.getElementById("contactEmergency");
var addBtn = document.getElementById("addModalBtn");
var updateBtn = document.getElementById("updateModalBtn");
var search = document.getElementById("searchInput")
var contactCounter = document.getElementById("totalContacts");
var contactCounterSpan = document.getElementById("totalContactsSpan");
var favoriteCounter = document.getElementById("totalFavContacts");
var emergencyCounter = document.getElementById("totalEmergencyContacts")
var favSection = document.getElementById("bigFavItem");
var emergencySection = document.getElementById("bigEmergencyItem");
var contactList = [];
var favContactList = [];
var emergencyContactList = [];

(function defaultDisplay(){
    contactList = JSON.parse(localStorage.getItem("contact")) || [];

    if(contactList.length > 0) {
        contactList = JSON.parse(localStorage.getItem("contact"));
        displayContact(contactList);
        dispalyFavourite(contactList);
        displayEmergency(contactList);
        } else {
            reseter();
        }
})();

function reseter() {
    document.getElementById("contactCardContainer").innerHTML = `
            <div class="col-12 text-center py-5">
                                    <div class="d-flex align-items-center justify-content-center mx-auto mb-4 bg-secondary-subtle
                                             rounded-4" style="width: 80px; height: 80px;">
                                        <i class="fas fa-address-book text-secondary fs-4"></i>
                                    </div>
                                    <p class="text-muted fw-semibold mb-1">No contacts found</p>
                                    <p class="text-secondary small">
                                        Click <strong>"Add Contact"</strong> to get started
                                    </p>
                                </div> 
            `

    favSection.innerHTML = `
            <div class="col-12">
                    <div id="emptyStateFav" class="empty-state">
                      <p class="text-muted mb-0">No favorites yet</p>
                    </div>
                  </div>
            `

    emergencySection.innerHTML = `
            <div class="col-12">
                    <div id="emptyStateEmergency" class="empty-state">
                      <p class="text-muted mb-0">No emergency contacts</p>
                    </div>
                  </div>
            `

    contactCounter.innerHTML = 0;
    contactCounterSpan.innerHTML = 0;
    favoriteCounter.innerHTML = 0;
    emergencyCounter.innerHTML = 0; 
}

function addContact() {
    var valid = inputValidation(fullName) && inputValidation(phoneNumber) && inputValidation(email) && inputValidation(group);
    if (valid) {
        var contactItem = {
            avatar: avatar.files[0] ? `../img/${avatar.files[0].name}`: `../img/phone-book.png`,
            name: fullName.value,
            mobileNumber: phoneNumber.value,
            email: email.value,
            address: address.value,
            group: group.value,
            notes: notes.value,
            favourite: favourite.checked,
            emergency: emergency.checked
        }

        contactList.push(contactItem);

        localStorage.setItem("contact", JSON.stringify(contactList));

        clearInputs();
        contactModal.hide();

        Swal.fire({
            title: "Added!",
            icon: "success",
            text: "contact has been saved successfully",
            draggable: false,
            showConfirmButton: false,
            timer: 1500
        });

        displayContact(contactList);
        dispalyFavourite(contactList);
        displayEmergency(contactList);
    }
}

function closeContactModal() {
    clearInputs();
    contactModal.hide();
}

function clearInputs() {
    avatar.value = "";
    avatarPreview.innerHTML = `<i class="fas fa-user"></i>`;
    fullName.value = "";
    phoneNumber.value= "";
    email.value = "";
    address.value = "";
    email.value = "";
    address.value = "";
    group.value = "";
    notes.value = "";
    favourite.checked = false;
    emergency.checked = false;
}

function displayContact(list) {
    var blackBox = "";
    for(var i = 0; i < list.length; i++) {
        blackBox += `
        <div  class="col-md-6 col-lg-12 col-xl-6 mb-4">
                            <div class="contact-card">
                                <div class="contact-card-header">
                                    <div class="d-flex align-items-start justify-content-start gap-3">
                                        <div class="position-relative flex-shrink-0  ">
                                            <img src="${list[i].avatar}" alt="${list[i].name}"
                                                class="contact-card-avatar object-fit-cover">
                                            <div
                                                class="badge-icon badge-heart d-flex justify-content-center align-items-center rounded-circle ${list[i].emergency ? `d-flex` : `d-none`}" 
                                                id="emergency-badge">
                                                <i class="fas fa-heart-pulse"></i>
                                            </div>
                                            <div
                                                class="badge-icon badge-star d-flex justify-content-center align-items-center rounded-circle ${list[i].favourite ? `d-flex` : `d-none`}" 
                                                id="fav-badge">
                                                <i class="fas fa-star"></i>
                                            </div>
                                        </div>
                                        <div class="flex-1 min-w-0 pt-1">
                                            <h3 class="contact-card-name truncate m-0 ">${list[i].name}</h3>
                                            <div class="d-flex align-items-center gap-2 mt-1">
                                                <div class="contact-card-phone-container flex-shrink-0">
                                                    <i class="contact-card-phone-icon fas fa-phone"></i>
                                                </div>
                                                <span class="contact-card-phone truncate">${list[i].mobileNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="contact-details">
                                        <div class="contact-detail-item">
                                            <div
                                                class="contact-detail-icon-container d-flex align-items-center justify-content-center violet">
                                                <i class="contact-detail-icon violet fas fa-envelope"></i>
                                            </div>
                                            <span class="contact-detail-text truncate">${list[i].email}</span>
                                        </div>

                                        <div class="contact-detail-item">
                                            <div
                                                class="contact-detail-icon-container d-flex align-items-center justify-content-center emerald">
                                                <i class="contact-detail-icon emerald fas fa-location-dot"></i>
                                            </div>
                                            <span class="contact-detail-text truncate">${list[i].address}</span>
                                        </div>
                                    </div>


                                    <div class="contact-tags">
                                        <span class="contact-tag d-inline-flex align-items-center ${list[i].group}">${list[i].group}</span>
                                        ${list[i].emergency ? `<span class="contact-tag d-inline-flex align-items-center contact-emergency">
                                            <i class="fa-solid fa-heart-pulse me-1"></i>
                                            Emergency
                                            </span>`:``}
                                    </div>
                                </div>

                             
                                <div class="contact-card-actions">
                                    <div class="action-buttons-left">
                                        <a href="tel:${list[i].mobileNumber}" id="callBtn" class="action-button call" title="Call">
                                            <i class="fas fa-phone"></i>
                                        </a>

                                        <a class="action-button email" id="emailBtn" title="Email" href="mailto:${list[i].email}">
                                            <i class="fas fa-envelope"></i>
                                        </a>
                                    </div>
                                    <div class="action-buttons-right">
                                        <button class="action-button favorite" id="favBtn" title="Favorite" onclick="favouriteAdder(${i})" >
                                            <i class="${list[i].favourite ? `fa-solid fa-star` : `fa-regular fa-star`}"></i>
                                        </button>
                                        <button class="action-button emergency" id="emergncyBtn" title="Emergency" onclick="emergencyAdder(${i})">
                                            <i class="${list[i].emergency ? `fa-solid fa-heart-pulse` : `fa-regular fa-heart`}"></i>
                                        </button>
                                        <button class="action-button edit" id="editBtn" title="Edit" onclick="editContactItem(${i})">
                                            <i class="fas fa-pen"></i>
                                        </button>
                                        <button class="action-button delete"id="deleteBtn" title="Delete" onclick="deleteContactItem(${i})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>`
        }
    document.getElementById("contactCardContainer").innerHTML = blackBox;
    contactCounter.innerHTML = contactList.length;
    contactCounterSpan.innerHTML = contactList.length;
}

function deleteContactItem(idx) {
    Swal.fire({
        title: "Delete Contact?",
        html: `Are you sure you want to delete ${contactList[idx].name}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#515151",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(idx, 1);
            localStorage.setItem("contact", JSON.stringify(contactList));
            console.log(contactList.length);
            if(contactList.length <= 0) {
                reseter();
                Swal.fire({
                    title: "Deleted!",
                    html: "contact has been deleted.",
                    icon: "success"
                });
            } else {
                displayContact(contactList);
                dispalyFavourite(contactList);
                displayEmergency(contactList);
                Swal.fire({
                    title: "Deleted!",
                    html: "contact has been deleted.",
                    icon: "success"
                });
            }
        }
    });
}

function favouriteAdder(idx) {
    contactList[idx].favourite = !contactList[idx].favourite;

    localStorage.setItem("contact", JSON.stringify(contactList));

    displayContact(contactList);
    dispalyFavourite(contactList);
    displayEmergency(contactList);
}

function emergencyAdder(idx) {
    contactList[idx].emergency = !contactList[idx].emergency;

    localStorage.setItem("contact", JSON.stringify(contactList));

    displayContact(contactList);
    dispalyFavourite(contactList);
    displayEmergency(contactList);
}

function dispalyFavourite(list) {
    favContactList = [];
    var favouriteBlackBox = "";
    
    for(var i = 0; i < list.length; i++) {
        if(list[i].favourite) {
            favContactList.push(list[i]);
            favouriteBlackBox += `
            <div class="col-12">
                    <div
                      id="smallFavItem"
                      class="contact-item d-flex flex-row justify-content-between align-items-center gap-3 p-2 rounded-3 mb-3"
                    >
                      <div class="flex-shrink-0">
                        <img
                          src="${list[i].avatar}"
                          alt="${list[i].name}"
                          class="contact-avatar"
                        />
                      </div>
                      <div class="flex-grow-1 text-truncate">
                        <h4
                          class="mb-0 fw-medium text-dark small text-truncate"
                        >
                          ${list[i].name}
                        </h4>
                        <p class="mb-0 text-muted small text-truncate">
                          ${list[i].mobileNumber}
                        </p>
                      </div>
                      <a
                        href="tel:${list[i].mobileNumber}"
                        class="call-btn d-flex align-items-center justify-content-center flex-shrink-0"
                      >
                        <i class="fas fa-phone"></i>
                      </a>
                    </div>
                  </div>
            `;
        }
    }

    if(favContactList.length == 0) {
        favouriteBlackBox = `
            <div class="col-12">
                    <div id="emptyStateFav" class="empty-state">
                      <p class="text-muted mb-0">No favorites yet</p>
                    </div>
                  </div>
            `
        }

    localStorage.setItem("favList", JSON.stringify(favContactList));
    favoriteCounter.innerHTML = favContactList.length;
    favSection.innerHTML = favouriteBlackBox;
}

function displayEmergency(list) {
    emergencyContactList = [];
    emergencyBlackBox = "";

    for(var i = 0; i < list.length; i++) {
        if(list[i].emergency) {
            emergencyContactList.push(list[i]);

            emergencyBlackBox += `
            <div class="col-12">
                    <div
                      id="smallEmergncyItem"
                      class="contact-item-emergency d-flex flex-row align-items-center gap-3 p-2 rounded-3"
                    >
                      <div class="flex-shrink-0">
                        <img
                          src="${list[i].avatar}"
                          alt="${list[i].name}"
                          class="contact-avatar"
                        />
                      </div>
                      <div class="flex-grow-1 text-truncate">
                        <h4
                          class="mb-0 fw-medium text-dark small text-truncate"
                        >
                          ${list[i].name}
                        </h4>
                        <p class="mb-0 text-muted small text-truncate">
                          ${list[i].mobileNumber}
                        </p>
                      </div>
                      <a
                        href="tel:${list[i].mobileNumber}"
                        class="call-btn-emergency call-btn-rose d-flex align-items-center justify-content-center flex-shrink-0"
                      >
                        <i class="fas fa-phone"></i>
                      </a>
                    </div>
                  </div>
            `;
        }
    }
    if(emergencyContactList.length == 0) {
        emergencyBlackBox = `
        <div class="col-12">
                    <div id="emptyStateEmergency" class="empty-state">
                      <p class="text-muted mb-0">No emergency contacts</p>
                    </div>
                  </div>
        `
    }

    localStorage.setItem("emerList", JSON.stringify(emergencyContactList));
    emergencyCounter.innerHTML = emergencyContactList.length;
    emergencySection.innerHTML = emergencyBlackBox;
}

var updatedIDX;

function editContactItem(idx) {
    updatedIDX = idx;

    avatar.value = "";
    fullName.value = contactList[idx].name;
    phoneNumber.value = contactList[idx].mobileNumber;
    email.value = contactList[idx].email;
    address.value = contactList[idx].address;
    group.value = contactList[idx].group;
    notes.value = contactList[idx].notes;
    favourite.checked = contactList[idx].favourite;
    emergency.checked = contactList[idx].emergency;
    avatarPreview.innerHTML = contactList[idx].avatar && !contactList[idx].avatar.includes("phone-book.png")
    ? `<img src="${contactList[idx].avatar}" alt="" class="img-fluid rounded-circle">`
    : `<i class="fas fa-user"></i>`;
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    contactModal.show();
}

function updateContactItem() {
    contactList[updatedIDX].avatar = avatar.files[0] ? `../img/${avatar.files[0].name}` : contactList[updatedIDX].avatar;
    contactList[updatedIDX].name = fullName.value;
    contactList[updatedIDX].mobileNumber = phoneNumber.value;
    contactList[updatedIDX].email = email.value;
    contactList[updatedIDX].address = address.value;
    contactList[updatedIDX].group = group.value;
    contactList[updatedIDX].notes = notes.value;
    contactList[updatedIDX].favourite = favourite.checked;
    contactList[updatedIDX].emergency = emergency.checked;

    displayContact(contactList);
    dispalyFavourite(contactList);
    displayEmergency(contactList);
    localStorage.setItem("contact", JSON.stringify(contactList));

    clearInputs();
    contactModal.hide();

    Swal.fire({
        title: "updated!",
        icon: "success",
        text: "contact has been saved updated",
        draggable: false,
        showConfirmButton: false,
        timer: 1500
    });

    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
}

function contactsSearch() {
    var keyWord = search.value.toLowerCase().trim();
    var match = [];

    for(var i = 0; i < contactList.length; i++) {
        if(contactList[i].name.toLowerCase().includes(keyWord) || contactList[i].mobileNumber.includes(keyWord) || contactList[i].email.includes(keyWord)) {
            match.push(contactList[i])
        }
    }

    if(match.length > 0) {
        displayContact(match);
    } else {
        document.getElementById("contactCardContainer").innerHTML = `
                        <div class="col-12 text-center py-5">
                            <div class="d-flex align-items-center justify-content-center mx-auto mb-4 bg-secondary-subtle
                                     rounded-4" style="width: 80px; height: 80px;">
                                <i class="fas fa-address-book text-secondary fs-4"></i>
                            </div>
                            <p class="text-muted fw-semibold mb-1">No contacts found</p>
                            <p class="text-secondary small">
                                Click <strong>"Add Contact"</strong> to get started
                            </p>
                        </div> `
    }
}

function inputValidation(inputElement) {
    var regex = {
        contactName: /^[A-Z a-z]{2,50}$/,
        contactPhone: /^(?:\+?20|0)?1[0125][0-9]{8}$/,
        contactEmail: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
        contactGroup: /^(family|friends|work|school|other)$/,
    };

    var valid =regex[inputElement.id].test(inputElement.value);

    if(valid) {
        inputElement.classList.remove("is-invalid");
        inputElement.nextElementSibling.classList.replace("d-block", "d-none");
    } else {
        inputElement.classList.add("is-invalid");
        inputElement.nextElementSibling.classList.replace("d-none", "d-block");
    }

    return valid;
}

function avatarChangePreview() {
    if(avatar.files[0]) {
        avatarPreview.innerHTML = `<img src="../img/${avatar.files[0].name}" alt="" class="img-fluid rounded-circle">`;
    } else {
        avatarPreview.innerHTML = `<i class="fas fa-user"></i>`
    }
}

// function avatarChangePreview() {
//     if(avatar.files[0]) {
//         if(avatar.files[0].name == `phone-book.png`) {
//             avatarPreview.innerHTML = `<i class="fas fa-user"></i>`;
//         } else {
//             avatarPreview.innerHTML = `<img src="../img/${avatar.files[0].name}" alt="" class="img-fluid rounded-circle">`;
//         }
//     } else {
//         avatarPreview.innerHTML = `<i class="fas fa-user"></i>`
//     }
// }