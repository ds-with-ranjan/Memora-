import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // TYPES
  public type Reminder = {
    id : Int;
    title : Text;
    time : Text;
    isDone : Bool;
  };

  public type Medicine = {
    id : Int;
    name : Text;
    dosage : Text;
    frequency : Text;
    lastTaken : ?Int;
  };

  public type EmergencyContact = {
    id : Int;
    name : Text;
    relationship : Text;
    phone : Text;
  };

  public type MemoryNote = {
    id : Int;
    title : Text;
    content : Text;
    createdAt : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  // Per-user state
  public type UserData = {
    reminders : Map.Map<Int, Reminder>;
    medicines : Map.Map<Int, Medicine>;
    contacts : Map.Map<Int, EmergencyContact>;
    notes : Map.Map<Int, MemoryNote>;
    nextId : Int;
  };

  // State maps
  var userDataMap : Map.Map<Principal, UserData> = Map.empty<Principal, UserData>();
  var userProfiles : Map.Map<Principal, UserProfile> = Map.empty<Principal, UserProfile>();

  // Access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Helper functions
  func getOrCreateUserData(user : Principal) : UserData {
    switch (userDataMap.get(user)) {
      case (?existing) { existing };
      case (null) {
        let newData = createUserData();
        userDataMap.add(user, newData);
        newData;
      };
    };
  };

  func createUserData() : UserData {
    {
      reminders = Map.empty<Int, Reminder>();
      medicines = Map.empty<Int, Medicine>();
      contacts = Map.empty<Int, EmergencyContact>();
      notes = Map.empty<Int, MemoryNote>();
      nextId = 1;
    };
  };

  func updateUserData(user : Principal, newData : UserData) {
    userDataMap.add(user, newData);
  };

  // SORTING MODULES
  module TimeSort {
    public func compareByLastTaken(med1 : Medicine, med2 : Medicine) : Order.Order {
      switch (med1.lastTaken, med2.lastTaken) {
        case (?time1, ?time2) { Int.compare(time1, time2) };
        case (?_, null) { #less };
        case (null, ?_) { #greater };
        case (null, null) { #equal };
      };
    };

    public func compareByCreatedAt(note1 : MemoryNote, note2 : MemoryNote) : Order.Order {
      Int.compare(note1.createdAt, note2.createdAt);
    };
  };

  // USER PROFILE FUNCTIONS
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // REMINDERS
  public shared ({ caller }) func addReminder(title : Text, time : Text) : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reminders");
    };

    let userData = getOrCreateUserData(caller);
    let id = userData.nextId;
    let newReminder : Reminder = {
      id;
      title;
      time;
      isDone = false;
    };

    userData.reminders.add(id, newReminder);
    updateUserData(
      caller,
      {
        reminders = userData.reminders;
        medicines = userData.medicines;
        contacts = userData.contacts;
        notes = userData.notes;
        nextId = id + 1;
      },
    );
    id;
  };

  public query ({ caller }) func getAllReminders() : async [Reminder] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view reminders");
    };

    getOrCreateUserData(caller).reminders.values().toArray();
  };

  public shared ({ caller }) func toggleReminderDone(id : Int) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can modify reminders");
    };

    let userData = getOrCreateUserData(caller);
    switch (userData.reminders.get(id)) {
      case (null) { Runtime.trap("Reminder not found") };
      case (?reminder) {
        let updatedReminder : Reminder = {
          id = reminder.id;
          title = reminder.title;
          time = reminder.time;
          isDone = not reminder.isDone;
        };
        userData.reminders.add(id, updatedReminder);
      };
    };
  };

  // MEDICINES
  public shared ({ caller }) func addMedicine(name : Text, dosage : Text, frequency : Text) : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add medicines");
    };

    let userData = getOrCreateUserData(caller);
    let id = userData.nextId;
    let newMedicine : Medicine = {
      id;
      name;
      dosage;
      frequency;
      lastTaken = null;
    };

    userData.medicines.add(id, newMedicine);
    updateUserData(
      caller,
      {
        reminders = userData.reminders;
        medicines = userData.medicines;
        contacts = userData.contacts;
        notes = userData.notes;
        nextId = id + 1;
      },
    );
    id;
  };

  public query ({ caller }) func getAllMedicines() : async [Medicine] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view medicines");
    };

    getOrCreateUserData(caller).medicines.values().toArray().sort(TimeSort.compareByLastTaken);
  };

  public shared ({ caller }) func markMedicineTaken(id : Int) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update medicines");
    };

    let userData = getOrCreateUserData(caller);
    switch (userData.medicines.get(id)) {
      case (null) { Runtime.trap("Medicine not found") };
      case (?medicine) {
        let updatedMedicine : Medicine = {
          id = medicine.id;
          name = medicine.name;
          dosage = medicine.dosage;
          frequency = medicine.frequency;
          lastTaken = ?Time.now();
        };
        userData.medicines.add(id, updatedMedicine);
      };
    };
  };

  // EMERGENCY CONTACTS
  public shared ({ caller }) func addEmergencyContact(name : Text, relationship : Text, phone : Text) : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add contacts");
    };

    let userData = getOrCreateUserData(caller);
    let id = userData.nextId;
    let newContact : EmergencyContact = {
      id;
      name;
      relationship;
      phone;
    };

    userData.contacts.add(id, newContact);
    updateUserData(
      caller,
      {
        reminders = userData.reminders;
        medicines = userData.medicines;
        contacts = userData.contacts;
        notes = userData.notes;
        nextId = id + 1;
      },
    );
    id;
  };

  public query ({ caller }) func getAllEmergencyContacts() : async [EmergencyContact] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view contacts");
    };

    getOrCreateUserData(caller).contacts.values().toArray();
  };

  public shared ({ caller }) func deleteEmergencyContact(id : Int) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete contacts");
    };

    let userData = getOrCreateUserData(caller);
    if (not userData.contacts.containsKey(id)) {
      Runtime.trap("Contact not found");
    };
    userData.contacts.remove(id);
  };

  // MEMORY NOTES
  public shared ({ caller }) func addMemoryNote(title : Text, content : Text) : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add notes");
    };

    let userData = getOrCreateUserData(caller);
    let id = userData.nextId;
    let newNote : MemoryNote = {
      id;
      title;
      content;
      createdAt = Time.now();
    };

    userData.notes.add(id, newNote);
    updateUserData(
      caller,
      {
        reminders = userData.reminders;
        medicines = userData.medicines;
        contacts = userData.contacts;
        notes = userData.notes;
        nextId = id + 1;
      },
    );
    id;
  };

  public query ({ caller }) func getAllMemoryNotes() : async [MemoryNote] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view notes");
    };

    getOrCreateUserData(caller).notes.values().toArray().sort(TimeSort.compareByCreatedAt);
  };

  public shared ({ caller }) func deleteMemoryNote(id : Int) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete notes");
    };

    let userData = getOrCreateUserData(caller);
    if (not userData.notes.containsKey(id)) {
      Runtime.trap("Note not found");
    };
    userData.notes.remove(id);
  };
};
