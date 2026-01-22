import type { FC } from "react";

interface Props {
  titleText: string;
  searches: string[];
  onLabelClicked: (term: string) => void;
}

export const PreviousSearches: FC<Props> = ({
  titleText,
  searches,
  onLabelClicked,
}) => {
  return (
    <div className="previous-searches">
      <h2>{titleText}</h2>
      <ul className="previous-searches-list">
        {searches.map((term) => (
          <li key={term} onClick={() => onLabelClicked(term)}>
            {term}
          </li>
        ))}
      </ul>
    </div>
  );
};
