import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "react-spinners/BeatLoader";
import Error from "../components/Error";
import moment from "moment";
import StripeCheckout from "react-stripe-checkout";
import Swal from "sweetalert2";

function Bookingscreen({ match }) {
  const [loading, setloading] = useState(true);
  const [error, seterror] = useState();
  const [room, setroom] = useState();
  let { roomid, fromdate, todate } = useParams();
  const firstdate = moment(fromdate, "MM-DD-YYYY");
  const lastdate = moment(todate, "MM-DD-YYYY");
  const totaldays = moment.duration(lastdate.diff(firstdate)).asDays();
  const totalamount = room ? totaldays * room.rentperday : 0;

  const doSomething = async () => {
    if (!localStorage.getItem("currentUser")) {  
      window.location.reload = "/login";
    }
    try {
      setloading(true);
      const data = (await axios.post("/api/rooms/getroombyid", { roomid }))
        .data;

      console.log(data);
      setroom(data);
      setloading(false);
    } catch (error) {
      seterror(true);
      setloading(false);
    }
  };
  useEffect(() => {
    doSomething();
  }, []);

  async function onToken(token) {
    console.log(token);
    const bookingDetails = {
      room,
      userid: JSON.parse(localStorage.getItem("currentUser"))._id,
      fromdate,
      todate,
      totalamount,
      totaldays,
      token,
    };
    try {
      setloading(true);
      const result = await axios.post("/api/bookings/bookroom", bookingDetails);
      setloading(false);
      Swal.fire(
        "Congratulations",
        "Your room was booked succesfully",
        "success"
      ).then((result) => {
        window.location.href = "/profile";
      });
    } catch (error) {
      setloading(false);
      Swal.fire("Oops", "Something went wrong", "error");
    }
  }

  return (
    <div className="m-5">
      {loading ? (
        <h1>
          <Loader />
        </h1>
      ) : room ? (
        <div>
          <div className="row justify-content-center mt-5 bs">
            <div className="col-md-5">
              <h1>{room.name}</h1>
              <img src={room.imageurls[0]} className="bigimg" />
            </div>
            <div className="col-md-5">
              <div style={{ textAlign: "right" }}>
                <h1>Booking details</h1>
                <hr />

                <b>
                  <p>
                    Name :{" "}
                    {JSON.parse(localStorage.getItem("currentUser")).name}{" "}
                  </p>
                  <p>From Date : {fromdate}</p>
                  <p>To Date : {todate}</p>
                </b>

                <div style={{ textAlign: "right" }}>
                  <b>
                    <h1>Amount : </h1>
                    <hr />
                    <p>Total nights : {totaldays} </p>
                    <p>Price per night : {room.rentperday}</p>
                    <p>Total Amount : {totalamount}</p>
                  </b>
                </div>

                <div style={{ textAlign: "right" }}>
                  <StripeCheckout
                    amount={totalamount * 100}
                    token={onToken}
                    currency="RON"
                    stripeKey="pk_test_51PIyYxBtQFLVb3ruLDAqhhLMa3X6iVTSfYIVFmsgPDTiCKXkkp0vaYeeZdL50kNNW8iewrhphbRyl1dVwgPx5tfz00iv2GDv67"
                  >
                    <button className="btn btn-light">Pay Now</button>
                  </StripeCheckout>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Error />
      )}
    </div>
  );
}

export default Bookingscreen;
