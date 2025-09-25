import { useEffect, useState } from "react";
const useCred = () => {
  const id = localStorage.getItem("uid");
  const [user, setUser] = useState({});
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [slots, setSlots] = useState([]);
  const [services, setServices] = useState([]);
  const [guides, setGuides] = useState([]);
  const [staffs, setStaffs] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [service, setService] = useState([]);
  const [staff, setStaff] = useState({});
  const [slot, setSlot] = useState({});
  const [bookingsByEmail, setBookingsByEmail] = useState([]);
  const [bookings, setBookings] = useState([]);
  //fetch users
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/users");
        const result = await response.json();
        if (result.status) {
          // Sort users by role before setting the state
          const sortedUsers = result.users.sort((a, b) => {
            if (a.role < b.role) {
              return -1;
            }
            if (a.role > b.role) {
              return 1;
            }
            return 0;
          });
          setUsers(sortedUsers);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //fetch categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/categories");
        const result = await response.json();
        if (result.status) {
          // Sort users by role before setting the state

          setCategories(result.categories);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //fetch slots
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/slots");
        const result = await response.json();
        if (result.status) {
          // Sort users by role before setting the state

          setSlots(result.slots);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //fetch services
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/services");
        const result = await response.json();
        if (result.status) {
          setServices(result.services);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //fetch guides
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/guides");
        const result = await response.json();
        if (response.status) {
          setGuides(result.guides);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //fetch staffs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/staffs");
        const result = await response.json();
        if (response.status) {
          setStaffs(result.staffs);
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  //persist login
  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        try {
          const response = await fetch(`http://localhost:5000/user/${id}`);
          const result = await response.json();
          setUser(result.user);
        } catch (err) {
          fetchData();
        }
      };
      fetchData();
    } else {
      setUser({});
    }
  }, [id]);

  // Wait for all data to load before setting loading to false
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await Promise.all([
          fetch("http://localhost:5000/categories"),
          fetch("http://localhost:5000/slots"),
          fetch("http://localhost:5000/services"),
          fetch("http://localhost:5000/staffs"),
          fetch("http://localhost:5000/users"),
          fetch("http://localhost:5000/guides"),
        ]);
        const data = await Promise.all(response.map((res) => res.json()));
        const [
          categoriesRes,
          slotsRes,
          servicesRes,
          staffsRes,
          usersRes,
          guidesRes,
        ] = data;
        if (categoriesRes.status) setCategories(categoriesRes.categories);
        if (slotsRes.status) setSlots(slotsRes.slots);
        if (servicesRes.status) setServices(servicesRes.services);
        if (staffsRes.status) setStaffs(staffsRes.staffs);
        if (usersRes.status) setUsers(usersRes.users);
        if (guidesRes.status) setGuides(guidesRes.guides);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  //to get payment history
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/payments/${user.email}`
        );
        const result = await response.json();
        if (result.status) {
          setBookingsByEmail(result.payments);
        } else {
        }
      } catch (err) {
        console.log(err);
      }
    };
    user.role === "user" && fetchData();
  }, [user.email, user.role]);
  //to get all payments for admin
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:5000/get_bookings`);
        const result = await response.json();
        if (result.status) {
          setBookings(result.bookings);
        } else {
        }
      } catch (err) {
        console.log(err);
      }
    };
    user.role === "admin" && fetchData();
  }, [user.email, user.role]);

  //logout
  const logOut = () => {
    localStorage.removeItem("uid");
    setUser({});
  };

  return {
    user,
    setUser,
    users,
    setUsers,
    categories,
    setCategories,
    logOut,
    slots,
    setSlots,
    services,
    setServices,
    guides,
    setGuides,
    staffs,
    setStaffs,
    loading,
    service,
    setService,
    staff,
    setStaff,
    slot,
    setSlot,
    bookingsByEmail,
    setBookingsByEmail,
    bookings,
    setBookings,
  };
};

export default useCred;
