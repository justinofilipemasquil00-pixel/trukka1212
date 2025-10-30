-- Enable Row Level Security on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE loads ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE truck_drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Drop existing policies before creating new ones to avoid conflicts

-- Users table policies
DROP POLICY IF EXISTS "Users can view their own data" ON users;
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own data" ON users;
CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Profiles table policies
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON profiles;
CREATE POLICY "Profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Loads table policies
DROP POLICY IF EXISTS "Loads are viewable by everyone" ON loads;
CREATE POLICY "Loads are viewable by everyone" ON loads
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Cargo owners can create loads" ON loads;
CREATE POLICY "Cargo owners can create loads" ON loads
  FOR INSERT WITH CHECK (auth.uid() = cargo_owner_id);

DROP POLICY IF EXISTS "Cargo owners can update their own loads" ON loads;
CREATE POLICY "Cargo owners can update their own loads" ON loads
  FOR UPDATE USING (auth.uid() = cargo_owner_id);

DROP POLICY IF EXISTS "Cargo owners can delete their own loads" ON loads;
CREATE POLICY "Cargo owners can delete their own loads" ON loads
  FOR DELETE USING (auth.uid() = cargo_owner_id);

-- Trips table policies
DROP POLICY IF EXISTS "Trips are viewable by involved parties" ON trips;
CREATE POLICY "Trips are viewable by involved parties" ON trips
  FOR SELECT USING (
    auth.uid() IN (
      SELECT cargo_owner_id FROM loads WHERE id = load_id
      UNION
      SELECT driver_id
    )
  );

DROP POLICY IF EXISTS "Drivers can create trips" ON trips;
CREATE POLICY "Drivers can create trips" ON trips
  FOR INSERT WITH CHECK (auth.uid() = driver_id);

DROP POLICY IF EXISTS "Drivers can update their own trips" ON trips;
CREATE POLICY "Drivers can update their own trips" ON trips
  FOR UPDATE USING (auth.uid() = driver_id);

-- Truck drivers table policies
DROP POLICY IF EXISTS "Truck driver profiles are viewable by everyone" ON truck_drivers;
CREATE POLICY "Truck driver profiles are viewable by everyone" ON truck_drivers
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Drivers can insert their own profile" ON truck_drivers;
CREATE POLICY "Drivers can insert their own profile" ON truck_drivers
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Drivers can update their own profile" ON truck_drivers;
CREATE POLICY "Drivers can update their own profile" ON truck_drivers
  FOR UPDATE USING (auth.uid() = user_id);

-- Tracking points policies
DROP POLICY IF EXISTS "Tracking points are viewable by involved parties" ON tracking_points;
CREATE POLICY "Tracking points are viewable by involved parties" ON tracking_points
  FOR SELECT USING (
    auth.uid() IN (
      SELECT driver_id FROM trips WHERE id = trip_id
      UNION
      SELECT cargo_owner_id FROM loads WHERE id = (SELECT load_id FROM trips WHERE id = trip_id)
    )
  );

DROP POLICY IF EXISTS "Drivers can insert tracking points for their trips" ON tracking_points;
CREATE POLICY "Drivers can insert tracking points for their trips" ON tracking_points
  FOR INSERT WITH CHECK (
    auth.uid() = (SELECT driver_id FROM trips WHERE id = trip_id)
  );

-- Ratings policies
DROP POLICY IF EXISTS "Ratings are viewable by everyone" ON ratings;
CREATE POLICY "Ratings are viewable by everyone" ON ratings
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can create ratings" ON ratings;
CREATE POLICY "Users can create ratings" ON ratings
  FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Payments policies
DROP POLICY IF EXISTS "Payments are viewable by involved parties" ON payments;
CREATE POLICY "Payments are viewable by involved parties" ON payments
  FOR SELECT USING (auth.uid() IN (payer_id, payee_id));

DROP POLICY IF EXISTS "Payers can create payments" ON payments;
CREATE POLICY "Payers can create payments" ON payments
  FOR INSERT WITH CHECK (auth.uid() = payer_id);

DROP POLICY IF EXISTS "Involved parties can update payments" ON payments;
CREATE POLICY "Involved parties can update payments" ON payments
  FOR UPDATE USING (auth.uid() IN (payer_id, payee_id));

-- Notifications policies
DROP POLICY IF EXISTS "Users can view their own notifications" ON notifications;
CREATE POLICY "Users can view their own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own notifications" ON notifications;
CREATE POLICY "Users can update their own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Documents policies
DROP POLICY IF EXISTS "Users can view their own documents" ON documents;
CREATE POLICY "Users can view their own documents" ON documents
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own documents" ON documents;
CREATE POLICY "Users can insert their own documents" ON documents
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own documents" ON documents;
CREATE POLICY "Users can update their own documents" ON documents
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own documents" ON documents;
CREATE POLICY "Users can delete their own documents" ON documents
  FOR DELETE USING (auth.uid() = user_id);
