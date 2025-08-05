import PropTypes from 'prop-types';
import { useState } from 'react';

export function useReactiveForm(input){
    const [value, setValue] = useState(input);
    const onHandler = (event) => {
        setValue(event.target.value);
    }

    return [value, setValue, onHandler]
}

useReactiveForm.propTypes = {
    input: PropTypes.oneOfType[PropTypes.string.isRequired, PropTypes.number.isRequired, PropTypes.bool.isRequired]
}

