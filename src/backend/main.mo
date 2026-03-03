import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    id : Nat;
    name : Text;
    price : Nat;
    hook : Text;
    category : Text;
    image : Text;
  };

  let products = Map.empty<Nat, Product>();

  let initialProducts : [(Nat, Product)] = [
    (
      1,
      {
        id = 1;
        name = "Wireless Earbuds";
        price = 799;
        hook = "Premium sound, affordable price";
        category = "Electronics";
        image = "earbuds_image";
      },
    ),
    (
      2,
      {
        id = 2;
        name = "Smartwatch";
        price = 999;
        hook = "Track your fitness budget style";
        category = "Wearables";
        image = "smartwatch_image";
      },
    ),
    (
      3,
      {
        id = 3;
        name = "USB-C Cable";
        price = 199;
        hook = "Fast charging, durable design";
        category = "Accessories";
        image = "cable_image";
      },
    ),
    (
      4,
      {
        id = 4;
        name = "Portable Speaker";
        price = 899;
        hook = "Loud sound, budget price";
        category = "Electronics";
        image = "speaker_image";
      },
    ),
    (
      5,
      {
        id = 5;
        name = "Phone Case";
        price = 299;
        hook = "Stylish protection, great value";
        category = "Accessories";
        image = "phone_case_image";
      },
    ),
    (
      6,
      {
        id = 6;
        name = "Wireless Keyboard";
        price = 799;
        hook = "Work efficiently, spend less";
        category = "Computing";
        image = "keyboard_image";
      },
    ),
  ];

  for ((id, product) in initialProducts.values()) {
    products.add(id, product);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.toArray().filter(
      func((_, product)) { Text.equal(product.category, category) }
    ).map(func((_, product)) { product });
  };

  public query ({ caller }) func getAllCategories() : async [Text] {
    let categories = Set.empty<Text>();

    for (product in products.values()) {
      categories.add(product.category);
    };

    categories.toArray();
  };
};
