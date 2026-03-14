import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

actor {
  type BloodType = {
    #aPositive;
    #aNegative;
    #bPositive;
    #bNegative;
    #abPositive;
    #abNegative;
    #oPositive;
    #oNegative;
  };

  type Donor = {
    id : Nat;
    name : Text;
    bloodType : BloodType;
    phoneNumber : Text;
    city : Text;
  };

  module Donor {
    public func compare(donor1 : Donor, donor2 : Donor) : Order.Order {
      Text.compare(donor1.name, donor2.name);
    };
  };

  var nextDonorId = 0;

  let donors = Map.empty<Nat, Donor>();

  public shared ({ caller }) func registerDonor(name : Text, bloodType : BloodType, phoneNumber : Text, city : Text) : async () {
    let donor : Donor = {
      id = nextDonorId;
      name;
      bloodType;
      phoneNumber;
      city;
    };

    donors.add(nextDonorId, donor);
    nextDonorId += 1;
  };

  func filterByBloodType(bloodType : BloodType) : [Donor] {
    donors.values().toArray().filter(
      func(donor) {
        donor.bloodType == bloodType;
      }
    );
  };

  public query ({ caller }) func getAllDonors() : async [Donor] {
    donors.values().toArray().sort(); // Uses Donor.compare for sorting by name
  };

  public query ({ caller }) func getDonorsByBloodType(bloodType : BloodType) : async [Donor] {
    filterByBloodType(bloodType);
  };

  public query ({ caller }) func getDonorById(id : Nat) : async Donor {
    switch (donors.get(id)) {
      case (null) { Runtime.trap("Donor not found") };
      case (?donor) { donor };
    };
  };
};
