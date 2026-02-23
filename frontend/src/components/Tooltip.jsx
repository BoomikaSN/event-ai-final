import { useState } from "react";
import "./../styles.css"; // Ensure styles are imported if using specific CSS for tooltip

const Tooltip = ({ term, children }) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <span
            className="tooltip-container"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onClick={() => setIsVisible(!isVisible)} // Mobile tap support
            tabIndex="0" // Keyboard accessibility
            aria-label={`Definition of ${term}`}
        >
            <span className="tooltip-trigger">{children}</span>
            {isVisible && (
                <span className="tooltip-content" role="tooltip">
                    {term}
                </span>
            )}
        </span>
    );
};

export default Tooltip;
