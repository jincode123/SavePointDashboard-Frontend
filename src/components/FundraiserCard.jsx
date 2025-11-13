import { Link } from "react-router-dom";
import "./FundraiserCard.css";

function FundraiserCard(props) {
    const { fundraiserData } = props;
1
    return (
        <div className="fundraiser-card">
        <Link to={fundraiserLink}>
            <img src={fundraiserData.image} />
            <h3>{fundraiserData.title}</h3>
        </Link>
        </div>
    );
}

export default FundraiserCard;