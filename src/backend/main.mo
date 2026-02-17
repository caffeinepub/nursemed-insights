import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinStorage();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  public type Category = {
    id : Nat;
    name : Text;
    slug : Text;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  public type Article = {
    id : Nat;
    title : Text;
    slug : Text;
    coverImage : ?Storage.ExternalBlob;
    excerpt : Text;
    body : [Text];
    tags : [Text];
    authorName : Text;
    category : Category;
    createdAt : Time.Time;
    updatedAt : Time.Time;
    published : Bool;
  };

  public type AdPlacement = {
    header : ?Storage.ExternalBlob;
    sidebar : ?Storage.ExternalBlob;
    footer : ?Storage.ExternalBlob;
  };

  public type AffiliateResource = {
    id : Nat;
    title : Text;
    url : Text;
    description : Text;
    disclosure : Text;
  };

  public type SiteSettings = {
    siteTitle : Text;
    adsensePublisherId : ?Text;
    adPlacements : AdPlacement;
    sponsorshipPageContent : Text;
    donationsPageContent : Text;
    aboutPageContent : Text;
    contactPageContent : Text;
    privacyPolicyContent : Text;
    termsOfUseContent : Text;
    medicalDisclaimerContent : Text;
  };

  var nextId = 1;
  var initialized = false;
  var siteSettings : SiteSettings = {
    siteTitle = "HomePro Smart Advice";
    adsensePublisherId = null;
    adPlacements = {
      header = null;
      sidebar = null;
      footer = null;
    };
    sponsorshipPageContent = "Interested in sponsoring HomePro Smart Advice? Contact us for partnership opportunities!";
    donationsPageContent = "Support HomePro Smart Advice by donating via our secure platform.";
    aboutPageContent = "About HomePro Smart Advice: Your trusted source for home improvement tips.";
    contactPageContent = "Contact us at info@homepro.com";
    privacyPolicyContent = "Privacy Policy: We value your privacy and do not share your information.";
    termsOfUseContent = "Terms of Use: Please read our terms before using the site.";
    medicalDisclaimerContent = "Medical Disclaimer: Always consult a professional for specific advice.";
  };

  let categories = Map.empty<Nat, Category>();
  let articles = Map.empty<Nat, Article>();
  let affiliateResources = Map.empty<Nat, AffiliateResource>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not (AccessControl.isAdmin(accessControlState, caller))) {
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

  // Categories - Admin only for modifications, public for reading
  public shared ({ caller }) func createCategory(name : Text, slug : Text) : async Category {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextId;
    nextId += 1;
    let category = {
      id;
      name;
      slug;
      createdAt = Time.now();
      updatedAt = Time.now();
    };
    categories.add(id, category);
    category;
  };

  public query func getCategories() : async [Category] {
    // Public endpoint - accessible to all including guests
    categories.values().toArray();
  };

  public shared ({ caller }) func updateCategory(id : Nat, name : Text, slug : Text) : async Category {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (categories.get(id)) {
      case (null) { Runtime.trap("Category not found") };
      case (?existing) {
        let updated = {
          id;
          name;
          slug;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
        };
        categories.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func deleteCategory(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    categories.remove(id);
  };

  // Articles - Admin only for modifications, public for reading published articles
  public shared ({ caller }) func createArticle(
    title : Text,
    slug : Text,
    coverImage : ?Storage.ExternalBlob,
    excerpt : Text,
    body : [Text],
    tags : [Text],
    authorName : Text,
    categoryId : Nat
  ) : async Article {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let category = switch (categories.get(categoryId)) {
      case (null) { Runtime.trap("Category not found") };
      case (?cat) { cat };
    };
    let id = nextId;
    nextId += 1;
    let article = {
      id;
      title;
      slug;
      coverImage;
      excerpt;
      body;
      tags;
      authorName;
      category;
      createdAt = Time.now();
      updatedAt = Time.now();
      published = false;
    };
    articles.add(id, article);
    article;
  };

  public shared ({ caller }) func updateArticle(
    id : Nat,
    title : Text,
    slug : Text,
    coverImage : ?Storage.ExternalBlob,
    excerpt : Text,
    body : [Text],
    tags : [Text],
    authorName : Text,
    categoryId : Nat
  ) : async Article {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let category = switch (categories.get(categoryId)) {
      case (null) { Runtime.trap("Category not found") };
      case (?cat) { cat };
    };
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?existing) {
        let updated = {
          id;
          title;
          slug;
          coverImage;
          excerpt;
          body;
          tags;
          authorName;
          category;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
          published = existing.published;
        };
        articles.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func publishArticle(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?existing) {
        let updated = {
          id = existing.id;
          slug = existing.slug;
          body = existing.body;
          coverImage = existing.coverImage;
          excerpt = existing.excerpt;
          tags = existing.tags;
          authorName = existing.authorName;
          category = existing.category;
          published = true;
          title = existing.title;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
        };
        articles.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func unpublishArticle(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?existing) {
        let updated = {
          id = existing.id;
          slug = existing.slug;
          body = existing.body;
          coverImage = existing.coverImage;
          excerpt = existing.excerpt;
          tags = existing.tags;
          authorName = existing.authorName;
          category = existing.category;
          published = false;
          title = existing.title;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
        };
        articles.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteArticle(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    articles.remove(id);
  };

  public query func getPublishedArticles() : async [Article] {
    // Public endpoint - accessible to all including guests
    articles.values().toArray().filter(func(article : Article) : Bool { article.published });
  };

  public query func getArticleBySlug(slug : Text) : async ?Article {
    // Public endpoint - accessible to all including guests
    // Returns only published articles to non-admin users
    let articleOpt = articles.values().toArray().find(func(article : Article) : Bool { article.slug == slug });
    switch articleOpt {
      case (null) { null };
      case (?article) {
        if (article.published) {
          ?article;
        } else {
          null;
        };
      };
    };
  };

  public query ({ caller }) func getAllArticles() : async [Article] {
    // Admin-only endpoint to view all articles including unpublished
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all articles");
    };
    articles.values().toArray();
  };

  // Site Settings - Admin only for modifications, public for reading
  public shared ({ caller }) func updateSiteSettings(
    siteTitle : Text,
    adsensePublisherId : ?Text,
    adPlacements : AdPlacement,
    sponsorshipPageContent : Text,
    donationsPageContent : Text,
    aboutPageContent : Text,
    contactPageContent : Text,
    privacyPolicyContent : Text,
    termsOfUseContent : Text,
    medicalDisclaimerContent : Text
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    siteSettings := {
      siteTitle;
      adsensePublisherId;
      adPlacements;
      sponsorshipPageContent;
      donationsPageContent;
      aboutPageContent;
      contactPageContent;
      privacyPolicyContent;
      termsOfUseContent;
      medicalDisclaimerContent;
    };
  };

  public query func getSiteSettings() : async SiteSettings {
    // Public endpoint - accessible to all including guests
    siteSettings;
  };

  // Affiliate Resources - Admin only for modifications, public for reading
  public shared ({ caller }) func createAffiliateResource(
    title : Text,
    url : Text,
    description : Text,
    disclosure : Text
  ) : async AffiliateResource {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextId;
    nextId += 1;
    let resource = {
      id;
      title;
      url;
      description;
      disclosure;
    };
    affiliateResources.add(id, resource);
    resource;
  };

  public query func getAffiliateResources() : async [AffiliateResource] {
    // Public endpoint - accessible to all including guests
    affiliateResources.values().toArray();
  };

  public shared ({ caller }) func updateAffiliateResource(
    id : Nat,
    title : Text,
    url : Text,
    description : Text,
    disclosure : Text
  ) : async AffiliateResource {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (affiliateResources.get(id)) {
      case (null) { Runtime.trap("Affiliate resource not found") };
      case (?_) {
        let updated = {
          id;
          title;
          url;
          description;
          disclosure;
        };
        affiliateResources.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func deleteAffiliateResource(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    affiliateResources.remove(id);
  };

  // Initialize default categories for HomePro Smart Advice
  public shared ({ caller }) func initialize() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (initialized) {
      Runtime.trap("Already initialized");
    };
    ignore await createCategory("Home Maintenance", "home-maintenance");
    ignore await createCategory("Cleaning", "cleaning");
    ignore await createCategory("Organization", "organization");
    ignore await createCategory("Gardening", "gardening");
    initialized := true;
  };
};
