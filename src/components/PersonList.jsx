import {useEffect, useState} from "react";
import axios from "axios";

function PersonLocation(props) {
    let locationStr = `${props.location.city}, ${props.location.state}`;

    return (
        <div>Address: {locationStr}</div>
    )
}


function Person(props) {
    console.log(props);
    return (
        <div className="person-card">
            <div className="person-card-title">
                <div>{props.person.name.first} - {props.person.login.uuid}</div>
            </div>
            <hr/>
            <div className="person-card-content">
                <div className="person-card-image-card">
                    <img src={props.person.picture.large} alt="user-picture"/>
                    <button className="person-card-details-btn">Details</button>
                </div>
                <div className="person-card-info">
                    <div>User Name: {props.person.login.username}</div>
                    <div>Gender: {props.person.gender}</div>
                    <div>Time Zone Description: {props.person.location.timezone.description}</div>
                    <PersonLocation location={props.person.location}/>
                    <div>Email: {props.person.email}</div>
                    <div>Birth Date and Age: {props.person.dob.date} ({props.person.dob.age})</div>
                    <div>Register Date: {props.person.registered.date}</div>
                    <div>Phone#: {props.person.cell}</div>
                </div>
            </div>
        </div>
    )
}


function PersonList() {
    const [persons, setPersons] = useState([]);

    useEffect(() => {
        const fetchPersons = async () => {
            axios.get(`https://randomuser.me/api/?results=10`)
                .then(res => {
                    console.log(res.data);
                    const persons = res.data.results;
                    setPersons(persons);
                })

        }

        fetchPersons();
    }, [])


    return (
        <div className="person-list">
            <h1 className="person-list-title">User List</h1>
            {persons.map((person, index) => (
                <Person key={index} person={person}/>
            ))}
        </div>
    )

}

export default PersonList;