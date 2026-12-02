import { useState } from "react";

import { Picker } from '@react-native-picker/picker';

export default function DynamicDropdown() {
  //TODO: either pass this or load this array from the db
  const mockedDynamics =
    [{
      groupId: 'uuid-of-other-group',
      name: 'OtherDynamic'
    },
    {
      groupId: 'uuid-of-default-group',
      name: 'DefaultGroup',
    },

    {
      groupId: 'uuid-of-third-dynamic',
      name: 'Dynamic instaed of Group!!'
    }];

  // TODO: either pass this into the component or laod this from localstorage // db or something
  const defaultSelectedDynamic = 'uuid-of-default-group';

  const [selectedDyanamic, setSelectedDynamic] = useState(defaultSelectedDynamic);

  return (
    <Picker
      selectedValue={selectedDyanamic}
      onValueChange={(itemValue, _) => {
        setSelectedDynamic(itemValue);
        // TODO set global group id too in localstorage // db // wherever we store it
      }}>
      {mockedDynamics.map(dynamicItem => (
        <Picker.Item label={dynamicItem.name} value={dynamicItem.groupId} />
      ))}
    </Picker>
  );
}